import type { Lesson } from '@/lib/content/schema'

export const FOUNDATION_MODELS: Lesson = {
  id: 'foundation-models',
  title: {
    es: 'Un modelo fundacional sirve para muchas tareas',
    en: 'One foundation model can do many tasks',
  },
  summary: {
    es: 'Tomás trabaja solo en un museo y tiene cinco encargos para este mes: ¿cuáles puede hacer un mismo modelo y cuáles piden otro tipo? Su caso sirve para distinguir cuatro tipos de modelo y para ordenar las etapas por las que pasa un modelo fundacional.',
    en: 'Tomás runs a museum on his own, with five jobs to finish this month: which of them can one model do, and which need another kind? His case helps you tell four kinds of model apart and put the stages of a foundation model in order.',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'explain-foundation-model-do',
      text: {
        es: 'Explicar por qué un modelo fundacional puede hacer tareas que nadie le enseñó por separado.',
        en: 'Explain why a foundation model can do tasks that nobody taught it separately.',
      },
      tasks: ['2.1'],
      sections: ['one-model-many-tasks', 'text-models'],
    },
    {
      id: 'tell-apart-llm-multimodal',
      text: {
        es: 'Distinguir un LLM, un modelo multimodal, un modelo de difusión y un modelo de embeddings por lo que reciben y lo que producen.',
        en: 'Tell apart an LLM, a multimodal model, a diffusion model and an embedding model by what they take in and what they produce.',
      },
      tasks: ['2.1'],
      sections: [
        'text-models',
        'what-goes-in-what-comes-out',
        'from-noise-to-image',
      ],
    },
    {
      id: 'choose-kind-model-suits',
      text: {
        es: 'Elegir qué tipo de modelo conviene para un caso de uso.',
        en: 'Choose the kind of model that suits a use case.',
      },
      tasks: ['2.1'],
      sections: ['what-goes-in-what-comes-out', 'uses'],
    },
    {
      id: 'put-stages-foundation-model',
      text: {
        es: 'Ordenar las etapas de la vida de un modelo fundacional y decir qué pasa en cada una.',
        en: 'Put the stages of the foundation model lifecycle in order and say what happens in each.',
      },
      tasks: ['2.1'],
      sections: ['lifecycle'],
    },
  ],
  sections: [
    {
      id: 'one-model-many-tasks',
      title: {
        es: 'Un solo modelo hace varios encargos',
        en: 'One model does several jobs',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Tomás Quispe es el único empleado de un pequeño museo ferroviario de Sucre, en Bolivia. El museo reabre a fin de mes, y él tiene cinco encargos pendientes:',
            en: 'Tomás Quispe is the only employee of a small railway museum in Sucre, Bolivia. The museum reopens at the end of the month, and he has five jobs to finish:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: 'Resumir en 120 palabras un catálogo de 30 páginas.',
              en: 'Sum up a 30-page catalog in 120 words.',
            },
            {
              es: 'Poner en inglés el texto que acompaña a cada pieza.',
              en: 'Translate the label of each object into English.',
            },
            {
              es: 'Escribir el código de un formulario de visitas para la página web.',
              en: 'Write the code for a visit form on the website.',
            },
            {
              es: 'Pasar a una tabla las fichas viejas, escritas a mano.',
              en: 'Turn the old handwritten record cards into a table.',
            },
            {
              es: 'Crear la imagen de un afiche.',
              en: 'Create the image for a poster.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Tomás creía que cada encargo necesitaba su propio programa. El filtro de su correo, por ejemplo, hace una sola cosa. Es un modelo que aprendió de miles de mensajes marcados como correo normal o correo no deseado (spam). Si recibe el catálogo, contesta con una de esas dos opciones. Un modelo entrenado así, para una sola tarea, se llama modelo tradicional (traditional model).',
            en: 'Tomás used to think each job needed its own program. His email filter, for example, does only one thing. It is a model that learned from thousands of messages marked as spam or not spam. Hand it the catalog and it answers with one of those two options. A model trained that way, for a single task, is called a traditional model (modelo tradicional).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una tarde copió una página del catálogo en un chatbot y le pidió un resumen. Después escribió «ahora póngala en inglés», y el chatbot también lo hizo. Detrás había un [[foundation-model|modelo fundacional]] (foundation model, FM), un modelo entrenado con una enorme cantidad de datos variados, que sirve para muchas tareas.[^what-are-foundation-models] La tarea llega en el prompt, el texto que recibe el modelo en cada solicitud.',
            en: 'One afternoon he pasted a page of the catalog into a chatbot and asked for a summary. Then he wrote “now translate it into English”, and the chatbot did that too. Behind it was a [[foundation-model|foundation model]] (modelo fundacional, FM), a model trained on an enormous amount of varied data, which can do many tasks.[^what-are-foundation-models] The task arrives in the prompt, the text the model receives in each request.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué hace falta para pedir otra tarea',
            en: 'What it takes to ask for another task',
          },
          columns: [
            { es: 'Pregunta', en: 'Question' },
            { es: 'Modelo tradicional', en: 'Traditional model' },
            { es: 'Modelo fundacional', en: 'Foundation model' },
          ],
          rows: [
            [
              { es: '¿De qué aprendió?', en: 'What did it learn from?' },
              {
                es: 'De ejemplos de una tarea, como los correos marcados',
                en: 'Examples of one task, such as the marked emails',
              },
              {
                es: 'De una enorme cantidad de datos variados',
                en: 'An enormous amount of varied data',
              },
            ],
            [
              {
                es: '¿Qué hace usted para pedirle otra tarea?',
                en: 'What do you do to ask for another task?',
              },
              {
                es: 'Entrenar otro modelo con otros ejemplos',
                en: 'Train another model on other examples',
              },
              { es: 'Escribir otro prompt', en: 'Write another prompt' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Según AWS, usar un modelo fundacional ya entrenado es más rápido y más barato que crear uno desde cero.[^what-are-foundation-models] Eso hace Tomás. También va a leer cada resultado antes de usarlo, porque un modelo que puede hacer muchas tareas no las hace todas igual de bien.',
            en: 'According to AWS, using a foundation model that is already trained is faster and cheaper than building one from scratch.[^what-are-foundation-models] That is what Tomás does. He is also going to read every result before he uses it, because a model that can do many tasks doesn’t do all of them equally well.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un LLM es una clase de modelo fundacional',
            en: 'An LLM is one class of foundation model',
          },
          body: {
            es: 'Detrás de aquel chatbot hay un modelo de lenguaje de gran tamaño (large language model, LLM), la clase de modelo fundacional que trabaja con el lenguaje.[^what-is-generative-ai] Otros modelos fundacionales crean imágenes o convierten lo que reciben en un vector, una lista de números.[^bedrock-key-terms]',
            en: 'Behind that chatbot is a large language model (modelo de lenguaje de gran tamaño, LLM), the class of foundation model that works with language.[^what-is-generative-ai] Other foundation models create images or turn what they receive into a vector, a list of numbers.[^bedrock-key-terms]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-chess-club',
            type: 'single',
            objective: 'explain-foundation-model-do',
            prompt: {
              es: 'Una cámara de comercio usa un modelo fundacional para resumir las actas de sus reuniones. Ahora quiere sacar de cada acta la lista de tareas pendientes. ¿Qué conviene cambiar primero?',
              en: 'A chamber of commerce uses a foundation model to sum up the minutes of its meetings. Now it wants to pull the list of pending tasks out of each set of minutes. What should it change first?',
            },
            options: [
              {
                id: 'the-prompt',
                text: {
                  es: 'El prompt, para pedir la lista en lugar del resumen.',
                  en: 'The prompt, to ask for the list instead of the summary.',
                },
                correct: true,
                why: {
                  es: 'La tarea llega en el prompt. Si la lista sale incompleta, la cámara puede explicar mejor qué cuenta como tarea.',
                  en: 'The task arrives in the prompt. If the list comes out incomplete, the chamber can explain more clearly what counts as a task.',
                },
              },
              {
                id: 'the-training',
                text: {
                  es: 'El entrenamiento, para enseñarle con cientos de actas y sus tareas.',
                  en: 'The training, to teach it with hundreds of minutes and their tasks.',
                },
                correct: false,
                why: {
                  es: 'Así se empieza con un modelo tradicional. Este ya aprendió de textos muy variados.',
                  en: 'That is how you start with a traditional model. This one already learned from very varied texts.',
                },
              },
              {
                id: 'another-model',
                text: {
                  es: 'El modelo, para usar uno hecho solo para sacar tareas.',
                  en: 'The model, to use one built only to pull out tasks.',
                },
                correct: false,
                why: {
                  es: 'Un modelo distinto para cada tarea es lo que Tomás creía necesitar. Sacar datos de un texto es otro de los trabajos que hace un LLM.[^what-is-generative-ai]',
                  en: 'A different model for each task is what Tomás thought he needed. Pulling information out of a text is another of the jobs an LLM does.[^what-is-generative-ai]',
                },
              },
              {
                id: 'what-it-knows',
                text: {
                  es: 'Lo que sabe, para que olvide los resúmenes y aprenda a hacer listas.',
                  en: 'What it knows, so it forgets summaries and learns to make lists.',
                },
                correct: false,
                why: {
                  es: 'Una tarea no ocupa el lugar de otra. El mismo modelo puede resumir un acta hoy y sacar sus tareas mañana.',
                  en: 'One task doesn’t take the place of another. The same model can sum up the minutes today and pull out the tasks tomorrow.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'text-models',
      title: {
        es: 'Un LLM predice texto mirando todo lo anterior',
        en: 'An LLM predicts text by looking at everything before it',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El resumen y la traducción de Tomás los escribió un LLM, un modelo que aprendió de una enorme cantidad de texto y puede leerlo y escribirlo. Escribe un token a la vez, es decir, una palabra o un pedazo de palabra, y cada vez predice cuál sigue.',
            en: 'An LLM wrote Tomás’s summary and translation. It is a model that learned from an enormous amount of text and can read and write it. It writes one token at a time, that is, a word or a piece of a word, and each time it predicts which one comes next.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En la primera parte de su entrenamiento, nadie tuvo que escribir las respuestas.[^what-are-foundation-models] Tape la última palabra de una frase y la respuesta ya está ahí, debajo de su dedo. El modelo hace ese ejercicio con cantidades enormes de texto y se corrige hasta que predice bien el token que sigue.[^what-is-llm]',
            en: 'For the first part of its training, nobody had to write out the answers.[^what-are-foundation-models] Cover the last word of a sentence and the answer is already there, under your finger. The model does that exercise with huge amounts of text and corrects itself until it predicts the next token well.[^what-is-llm]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En esos textos hay resúmenes, cartas, traducciones y código. Para predecir cómo sigue cada uno, el modelo aprende los patrones de todos.[^what-is-generative-ai] Por eso después puede resumir un catálogo de trenes, aunque nadie lo haya entrenado para ese trabajo en particular.',
            en: 'Those texts include summaries, letters, translations and code. To predict how each one goes on, the model learns the patterns of them all.[^what-is-generative-ai] That is why it can later sum up a catalog of trains, even though nobody trained it for that particular job.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para predecir bien, también tiene que relacionar palabras que están separadas. En la sala uno del museo hay un cuento que dice: «La maquinista le dio el farol a la niña porque tenía miedo a la oscuridad». ¿Quién tenía miedo? La frase no lo aclara, pero usted seguramente pensó en la niña, porque un farol se le da a quien lo necesita.',
            en: 'To predict well, it also has to relate words that aren’t side by side. In room one of the museum there is a story that says: “The train driver gave the lantern to the girl because she was afraid of the dark.” Who was afraid? The sentence doesn’t make it clear, but you probably thought of the girl, because a lantern goes to the person who needs it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un LLM encuentra esas relaciones con la atención (attention), un mecanismo que calcula cuánto importa cada parte del texto para interpretar las demás.[^what-is-generative-ai] La atención es la base del [[transformer|transformador]] (transformer), el diseño de red neuronal (neural network) que usan los LLM.[^what-is-llm] Una red neuronal es un conjunto de cálculos pequeños conectados en capas. Un artículo de 2017 presentó el transformador y lo probó con traducciones del inglés al alemán y al francés.[^attention-is-all-you-need]',
            en: 'An LLM finds those relations with attention (atención), a mechanism that works out how much each part of the text matters for interpreting the rest.[^what-is-generative-ai] Attention is the basis of the [[transformer|transformer]] (transformador), the neural network (red neuronal) design that LLMs use.[^what-is-llm] A neural network is a set of small calculations connected in layers. A 2017 paper introduced the transformer and tested it by translating from English into German and French.[^attention-is-all-you-need]',
          },
        },
        {
          kind: 'callout',
          tone: 'idea',
          title: {
            es: 'La atención relaciona las palabras entre sí',
            en: 'Attention relates the words to each other',
          },
          body: {
            es: 'En la frase del cuento, «farol» y «oscuridad» pueden ayudar a unir «miedo» con «niña». Nadie escribió esa regla. El modelo aprendió a calcular cuánto pesa cada palabra del texto que tiene a la vista.',
            en: 'In the sentence from the story, “lantern” and “dark” can help connect “afraid” with “girl”. Nobody wrote that rule. The model learned to work out how much weight to give each word in the text it has in view.',
          },
        },
      ],
    },
    {
      id: 'what-goes-in-what-comes-out',
      title: {
        es: 'Mire qué entra y qué sale',
        en: 'Look at what goes in and what comes out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Tomás recibe un encargo más. Un coleccionista le manda la foto de un farol y pregunta qué piezas del museo se le parecen. Con ese ya son seis. En el laboratorio hay un LLM y otros tres modelos: el multimodal trabaja con más de un tipo de datos, el de difusión crea imágenes y el de embeddings convierte un texto en un vector, para comparar significados.',
            en: 'Tomás gets one more job. A collector sends him a photo of a brass lamp and asks which objects in the museum look like it. That makes six. The lab has an LLM and three other models: the multimodal one works with more than one type of data, the diffusion one creates images, and the embedding one turns a text into a vector, for comparing meanings.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Empiece por el resumen y use el LLM de solo texto en todos los trabajos que pueda. Cuando se detenga, mire la causa: no pudo recibir lo que entra, o no entrega lo que hace falta. Después pruebe con otro modelo. Uno de los seis trabajos necesita dos modelos en fila.',
            en: 'Start with the summary and use the text-only LLM for as many jobs as you can. When it stops, look at the reason: it couldn’t take what goes in, or it doesn’t produce what is needed. Then try another model. One of the six jobs needs two models in a row.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'chain-builder',
            connectorKind: 'model',
            forms: [
              {
                id: 'catalog',
                label: { es: 'Catálogo de 30 páginas', en: '30-page catalog' },
                mark: 'text',
                sample: {
                  es: 'La sala uno reúne locomotoras de vapor…',
                  en: 'Room one brings together steam locomotives…',
                },
              },
              {
                id: 'summary',
                label: { es: 'Resumen', en: 'Summary' },
                mark: 'text',
                sample: {
                  es: 'Cuatro salas, del vapor al diésel.',
                  en: 'Four rooms, from steam to diesel.',
                },
              },
              {
                id: 'label-es',
                label: { es: 'Texto en español', en: 'Label in Spanish' },
                mark: 'text',
                sample: {
                  es: 'Farol de latón para dar señales de noche.',
                  en: 'Farol de latón para dar señales de noche.',
                  lang: 'es',
                },
              },
              {
                id: 'label-en',
                label: { es: 'Texto en inglés', en: 'Label in English' },
                mark: 'text',
                sample: {
                  es: 'Brass lamp for giving signals at night.',
                  en: 'Brass lamp for giving signals at night.',
                  lang: 'en',
                },
              },
              {
                id: 'form-idea',
                label: { es: 'Idea de un formulario', en: 'Idea for a form' },
                mark: 'text',
                sample: {
                  es: 'Pida nombre, fecha y número de personas.',
                  en: 'Ask for name, date and number of visitors.',
                },
              },
              {
                id: 'form-code',
                label: { es: 'Código del formulario', en: 'Code for the form' },
                mark: 'code',
                sample: {
                  es: '<form> <input name="fecha"> …',
                  en: '<form> <input name="date"> …',
                },
              },
              {
                id: 'photo',
                label: { es: 'Foto de una pieza', en: 'Photo of an object' },
                mark: 'photo',
                sample: {
                  es: 'Un farol de latón con vidrio rojo',
                  en: 'A brass lamp with red glass',
                },
              },
              {
                id: 'description',
                label: { es: 'Descripción', en: 'Description' },
                mark: 'text',
                sample: {
                  es: 'Farol de latón, vidrio rojo, asa curva.',
                  en: 'Brass lamp, red glass, curved handle.',
                },
              },
              {
                id: 'old-card',
                label: {
                  es: 'Foto de una ficha vieja',
                  en: 'Photo of an old card',
                },
                mark: 'photo',
                sample: {
                  es: 'Letra a mano, 1926, tinta azul',
                  en: 'Handwriting, 1926, blue ink',
                },
              },
              {
                id: 'record',
                label: { es: 'Ficha en una tabla', en: 'Record in a table' },
                mark: 'table',
                sample: {
                  es: 'Año: 1926 · Pieza: campana de estación',
                  en: 'Year: 1926 · Object: station bell',
                },
              },
              {
                id: 'poster-idea',
                label: {
                  es: 'Frase para el afiche',
                  en: 'Sentence for the poster',
                },
                mark: 'text',
                sample: {
                  es: 'Un tren sobre un puente',
                  en: 'A train on a bridge',
                },
              },
              {
                id: 'poster',
                label: { es: 'Imagen del afiche', en: 'Poster image' },
                mark: 'drawing',
                sample: {
                  es: 'Una imagen que no existía',
                  en: 'An image that did not exist',
                },
              },
              {
                id: 'vector',
                label: { es: 'Vector para comparar', en: 'Vector to compare' },
                mark: 'vector',
                sample: {
                  es: '0.21, −0.47, 0.08, …',
                  en: '0.21, −0.47, 0.08, …',
                },
              },
            ],
            connectors: [
              {
                id: 'llm',
                name: { es: 'LLM (solo texto)', en: 'LLM (text only)' },
                steps: [
                  { from: 'catalog', to: 'summary' },
                  { from: 'label-es', to: 'label-en' },
                  { from: 'form-idea', to: 'form-code' },
                ],
              },
              {
                id: 'multimodal',
                name: { es: 'Modelo multimodal', en: 'Multimodal model' },
                steps: [
                  { from: 'catalog', to: 'summary' },
                  { from: 'label-es', to: 'label-en' },
                  { from: 'form-idea', to: 'form-code' },
                  { from: 'photo', to: 'description' },
                  { from: 'old-card', to: 'record' },
                ],
              },
              {
                id: 'diffusion',
                name: { es: 'Modelo de difusión', en: 'Diffusion model' },
                steps: [{ from: 'poster-idea', to: 'poster' }],
              },
              {
                id: 'embeddings',
                name: {
                  es: 'Embeddings (solo texto)',
                  en: 'Embeddings (text only)',
                },
                steps: [
                  { from: 'description', to: 'vector' },
                  { from: 'record', to: 'vector' },
                  { from: 'summary', to: 'vector' },
                ],
              },
            ],
            orders: [
              {
                id: 'sum-up',
                text: {
                  es: 'Resumir el catálogo en 120 palabras',
                  en: 'Sum up the catalog in 120 words',
                },
                from: 'catalog',
                to: 'summary',
                why: {
                  es: 'Entra texto y sale texto más corto.',
                  en: 'Text goes in and shorter text comes out.',
                },
              },
              {
                id: 'translate',
                text: {
                  es: 'Poner en inglés el texto de una pieza',
                  en: 'Translate the label of an object into English',
                },
                from: 'label-es',
                to: 'label-en',
                why: {
                  es: 'El mismo modelo con otra solicitud. Nadie lo volvió a entrenar.',
                  en: 'The same model with another request. Nobody trained it again.',
                },
              },
              {
                id: 'form',
                text: {
                  es: 'Escribir el código del formulario de visitas',
                  en: 'Write the code for the visit form',
                },
                from: 'form-idea',
                to: 'form-code',
                why: {
                  es: 'El código también es texto.',
                  en: 'Code is text too.',
                },
              },
              {
                id: 'old-record',
                text: {
                  es: 'Pasar una ficha vieja a una tabla',
                  en: 'Turn an old record card into a table',
                },
                from: 'old-card',
                to: 'record',
                why: {
                  es: 'Primero hay que ver la imagen. Un modelo de solo texto no la recibe.',
                  en: 'The image has to be read first. A text-only model does not take it.',
                },
              },
              {
                id: 'poster',
                text: {
                  es: 'Crear la imagen del afiche',
                  en: 'Create the poster image',
                },
                from: 'poster-idea',
                to: 'poster',
                why: {
                  es: 'Entra una frase y sale una imagen nueva.',
                  en: 'A sentence goes in and a new image comes out.',
                },
              },
              {
                id: 'similar',
                text: {
                  es: 'Buscar piezas parecidas a la de una foto',
                  en: 'Find objects similar to the one in a photo',
                },
                from: 'photo',
                to: 'vector',
                why: {
                  es: 'Un modelo describe la foto y otro convierte esa descripción en un vector que se puede comparar.',
                  en: 'One model describes the photo and another turns that description into a vector that can be compared.',
                },
              },
            ],
            finding: {
              es: 'Un solo modelo hizo varios encargos y solo cambió la solicitud. Hizo falta otro cuando ese no recibía lo que entraba o no entregaba lo que se pedía.',
              en: 'A single model did several jobs and only the request changed. Another one was needed when that model could not take what went in or did not give what was needed.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El mismo LLM hizo tres trabajos: el resumen, el texto en inglés y el formulario, porque el código también es texto. Se detuvo con la ficha vieja y con el farol, porque son fotos y ese modelo no recibe imágenes. Con el afiche sí recibió la frase, pero no entrega imágenes. Para eso hizo falta un [[diffusion-model|modelo de difusión]] (diffusion model).',
            en: 'The same LLM did three jobs: the summary, the label in English and the form, because code is text too. It stopped at the old record card and at the lamp, because those are photos and this model doesn’t take images. With the poster it did take the sentence, but it doesn’t produce images. That job needed a [[diffusion-model|diffusion model]] (modelo de difusión).',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un [[multimodal-model|modelo multimodal]] (multimodal model) recibe o produce más de un tipo de datos, como texto e imágenes. Por eso pudo leer la ficha y entregar una tabla. También hace los tres trabajos de texto. Para elegir entre ese modelo y el LLM, pruebe los dos con sus textos y compare la calidad y el precio.',
            en: 'A [[multimodal-model|multimodal model]] (modelo multimodal) takes in or produces more than one type of data, such as text and images. That is why it could read the record card and return a table. It does the three text jobs as well. To choose between that model and the LLM, try both on your own texts and compare quality and price.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La foto del farol necesitó dos modelos. El multimodal la describió con palabras, y el [[embedding-model|modelo de embeddings]] (embedding model) convirtió esa descripción en un vector que se puede comparar con los de otras piezas. El del laboratorio solo recibe texto. Hay otros que también reciben imágenes,[^what-is-nova-2] y con uno de esos basta un paso. Un modelo así es de embeddings y multimodal a la vez, porque los nombres se pueden combinar.',
            en: 'The photo of the lamp needed two models. The multimodal one described it in words, and the [[embedding-model|embedding model]] (modelo de embeddings) turned that description into a vector that can be compared with those of other objects. The one in the lab only takes text. There are others that take images too,[^what-is-nova-2] and with one of those a single step is enough. A model like that is an embedding model and also multimodal, because the names can be combined.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro tipos de modelo, por lo que reciben y lo que entregan',
            en: 'Four kinds of model, by what they take and what they produce',
          },
          columns: [
            { es: 'Modelo', en: 'Model' },
            { es: 'Qué entra', en: 'What goes in' },
            { es: 'Qué sale', en: 'What comes out' },
          ],
          rows: [
            [
              { es: 'LLM de solo texto', en: 'Text-only LLM' },
              { es: 'Texto', en: 'Text' },
              { es: 'Texto, también código', en: 'Text, code included' },
            ],
            [
              { es: 'Multimodal', en: 'Multimodal' },
              {
                es: 'Varios tipos de datos, como texto y fotos',
                en: 'Several types of data, such as text and photos',
              },
              {
                es: 'Texto y, en algunos, también voz[^what-is-nova-2] o imágenes[^nova-2-omni-preview]',
                en: 'Text and, in some, speech[^what-is-nova-2] or images[^nova-2-omni-preview] too',
              },
            ],
            [
              { es: 'De difusión', en: 'Diffusion' },
              {
                es: 'Una frase y, en algunos, también una imagen[^what-is-stable-diffusion]',
                en: 'A sentence and, in some, an image too[^what-is-stable-diffusion]',
              },
              {
                es: 'Una imagen o un video[^what-is-stable-diffusion]',
                en: 'An image or a video[^what-is-stable-diffusion]',
              },
            ],
            [
              { es: 'De embeddings', en: 'Embedding' },
              {
                es: 'Texto y, en algunos, también imágenes o audio[^what-is-nova-2]',
                en: 'Text and, in some, images or audio too[^what-is-nova-2]',
              },
              {
                es: 'Un vector, nunca una frase',
                en: 'A vector, never a sentence',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Un modelo multimodal puede entregar solo texto',
            en: 'A multimodal model may return only text',
          },
          body: {
            es: 'Amazon Nova 2 Lite es multimodal porque recibe texto, imágenes, video y documentos. Solo entrega texto, según la página de AWS consultada el 15 de diciembre de 2026.[^what-is-nova-2] Antes de elegir un modelo, busque en su página qué recibe y qué entrega.',
            en: 'Amazon Nova 2 Lite is multimodal because it takes text, images, video and documents. It returns only text, according to the AWS page read on December 15, 2026.[^what-is-nova-2] Before you choose a model, look on its page for what it takes and what it returns.',
          },
        },
      ],
    },
    {
      id: 'from-noise-to-image',
      title: {
        es: 'Un modelo de difusión empieza en el ruido',
        en: 'A diffusion model starts from noise',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Para el afiche, Tomás escribe «Un tren sobre un puente». El modelo de difusión empieza con ruido (noise), puntos al azar como los de un televisor sin señal. Después lo quita poco a poco, hasta que se ve una imagen.',
            en: 'For the poster, Tomás writes “A train on a bridge”. The diffusion model starts with noise (ruido), random dots like those on a TV with no signal. Then it removes the noise little by little, until a picture shows.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, deje el prompt del puente y el ruido A. Avance paso a paso y fíjese en cuál reconoce el tren. Después presione «Quitar ruido» para llegar al final. Cambie al ruido B sin tocar el prompt, termine también esa imagen y compare las dos.',
            en: 'In the lab, keep the bridge prompt and noise A. Move one step at a time and notice at which one you recognize the train. Then press “Remove noise” to go to the end. Switch to noise B without touching the prompt, finish that picture too, and compare the two.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'diffusion-steps',
            prompts: {
              bridge: {
                es: 'Un tren sobre un puente',
                en: 'A train on a bridge',
              },
              station: {
                es: 'Una estación de noche',
                en: 'A station at night',
              },
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el paso 5 del laboratorio todavía queda el 44.4% del ruido, y en el 15, menos del 10%. Los dos trenes cumplen con el mismo prompt, pero el del ruido A va hacia la derecha y el del ruido B, hacia la izquierda. El prompt no decía hacia dónde, y eso dependió del ruido inicial. Un modelo real repite su cálculo en cada paso,[^what-is-stable-diffusion] así que con más pasos tarda más.',
            en: 'At step 5 in the lab, 44.4% of the noise is still there, and at step 15, less than 10%. Both trains match the same prompt, but the one from noise A heads right and the one from noise B heads left. The prompt didn’t say which way, so that depended on the starting noise. A real model repeats its calculation at each step,[^what-is-stable-diffusion] so more steps take longer.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El modelo aprende por el camino contrario. Quienes lo entrenan agregan ruido a cada imagen hasta que ya no se reconoce nada, y él aprende a quitarlo. Para crear una imagen nueva, calcula cuánto ruido hay, resta una parte y repite, guiado por el prompt.[^what-is-stable-diffusion] El tren de Tomás no estaba escondido debajo de los puntos, porque esa imagen no existía.',
            en: 'The model learns by going the other way. The people who train it add noise to each image until nothing can be recognized, and the model learns to remove it. To create a new image, it works out how much noise there is, subtracts part of it and repeats, guided by the prompt.[^what-is-stable-diffusion] Tomás’s train was not hidden under the dots, because that image didn’t exist.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hay otros métodos para crear imágenes.[^what-is-generative-ai] Este logró imágenes de alta calidad en un artículo de 2020[^diffusion-paper] y hoy también sirve para crear videos.[^what-is-stable-diffusion] Tomás se queda con la segunda imagen. En una esquina del afiche escribe «Imagen creada con IA», para que nadie piense que es una foto.',
            en: 'There are other methods for creating images.[^what-is-generative-ai] This one produced high-quality images in a 2020 paper,[^diffusion-paper] and today it can create videos too.[^what-is-stable-diffusion] Tomás keeps the second picture. In a corner of the poster he writes “Image created with AI”, so nobody takes it for a photo.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-two-dragons',
            type: 'single',
            objective: 'tell-apart-llm-multimodal',
            prompt: {
              es: 'Un teatro de títeres le pide dos veces a un modelo de difusión «Un dragón que toma té». No cambia el prompt ni el número de pasos, y recibe dos dragones distintos. ¿Qué lo explica?',
              en: 'A puppet theater asks a diffusion model twice for “A dragon drinking tea”. It changes neither the prompt nor the number of steps, and gets two different dragons. What explains it?',
            },
            options: [
              {
                id: 'other-noise',
                text: {
                  es: 'Cada imagen empezó con un ruido distinto y desde ahí siguió otro camino.',
                  en: 'Each picture started from a different noise and followed its own path from there.',
                },
                correct: true,
                why: {
                  es: 'El punto de partida suele ser al azar. Algunos modelos dejan elegirlo con un número llamado semilla (seed).[^what-is-stable-diffusion]',
                  en: 'The starting point is usually random. Some models let you choose it with a number called a seed (semilla).[^what-is-stable-diffusion]',
                },
              },
              {
                id: 'learned-from-first',
                text: {
                  es: 'El modelo aprendió del primer dragón y mejoró el segundo.',
                  en: 'The model learned from the first dragon and improved the second.',
                },
                correct: false,
                why: {
                  es: 'Crear una imagen no entrena al modelo. Cada solicitud empieza de cero, desde su propio ruido.',
                  en: 'Creating a picture doesn’t train the model. Each request starts over, from its own noise.',
                },
              },
              {
                id: 'another-photo',
                text: {
                  es: 'El modelo encontró otro dibujo en su colección de dragones.',
                  en: 'The model found another drawing in its collection of dragons.',
                },
                correct: false,
                why: {
                  es: 'Un modelo de difusión no consulta un álbum. Forma la imagen paso a paso con los patrones que aprendió.',
                  en: 'A diffusion model doesn’t look through an album. It forms the picture step by step from the patterns it learned.',
                },
              },
              {
                id: 'short-prompt',
                text: {
                  es: 'El prompt es corto, y uno largo daría siempre la misma imagen.',
                  en: 'The prompt is short, and a long one would always give the same picture.',
                },
                correct: false,
                why: {
                  es: 'Con más detalles quedan menos cosas al azar, como el color del dragón. El ruido inicial seguiría cambiando, y la imagen también.',
                  en: 'More details leave fewer things to chance, such as the color of the dragon. The starting noise would still change, and so would the picture.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'uses',
      title: {
        es: 'Del encargo al tipo de modelo',
        en: 'From the job to the kind of model',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Cuatro de los cinco encargos del principio están entre los usos que nombra la guía del examen.[^aif-c01-domain-2] En esta primera tabla, el modelo crea algo que antes no existía. Para el audio hace falta otro tipo, el modelo de voz (speech model), que puede leer un texto en voz alta, como hace Amazon Polly.[^what-is-polly]',
            en: 'Four of the five jobs Tomás started with are among the uses that the exam guide names.[^aif-c01-domain-2] In this first table, the model creates something that didn’t exist before. Audio takes another kind, the speech model (modelo de voz), which can read a text out loud, as Amazon Polly does.[^what-is-polly]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Usos que crean algo',
            en: 'Uses that create something',
          },
          columns: [
            { es: 'Uso', en: 'Use' },
            { es: 'Tipo de modelo', en: 'Kind of model' },
            { es: 'Qué revisar', en: 'What to check' },
          ],
          rows: [
            [
              {
                es: '**Resumir** (summarization): el catálogo',
                en: '**Summarization** (resumir): the catalog',
              },
              { es: 'LLM[^what-is-llm]', en: 'LLM[^what-is-llm]' },
              {
                es: 'Que no falte lo importante ni aparezca algo inventado',
                en: 'That nothing important is missing and nothing is made up',
              },
            ],
            [
              {
                es: '**Traducir** (translation): los textos de las piezas',
                en: '**Translation** (traducir): the labels of the objects',
              },
              { es: 'LLM[^what-is-llm]', en: 'LLM[^what-is-llm]' },
              {
                es: 'Los nombres, las fechas y las palabras del oficio',
                en: 'The names, the dates and the words of the trade',
              },
            ],
            [
              {
                es: '**Escribir código** (code generation): el formulario',
                en: '**Code generation** (escribir código): the form',
              },
              { es: 'LLM[^what-is-llm]', en: 'LLM[^what-is-llm]' },
              {
                es: 'Que funcione: pruébelo antes de publicarlo',
                en: 'That it works: try it before you publish it',
              },
            ],
            [
              {
                es: '**Crear imágenes, video o audio** (image, video and audio generation): el afiche o la voz de una audioguía',
                en: '**Image, video and audio generation** (crear imágenes, video o audio): the poster, or the voice of an audio guide',
              },
              {
                es: 'De difusión para el afiche o un video;[^what-is-stable-diffusion] de voz para la audioguía',
                en: 'Diffusion for the poster or a video;[^what-is-stable-diffusion] a speech model for the audio guide',
              },
              {
                es: 'Que nadie confunda lo creado con algo real',
                en: 'That nobody takes what was created for something real',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En la segunda tabla, el modelo atiende a alguien o le ayuda a encontrar algo. Son ideas de Tomás para la página del museo. Compare las dos primeras filas: el asistente contesta, y el agente además cambia algo en otro sistema. Por eso Tomás tendría que decidir qué puede hacer el agente sin pedir permiso.',
            en: 'In the second table, the model answers someone or helps them find something. These are Tomás’s ideas for the museum’s website. Compare the first two rows: the assistant answers, and the agent also changes something in another system. That is why Tomás would have to decide what the agent may do without asking.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Usos que atienden o encuentran',
            en: 'Uses that answer or find',
          },
          columns: [
            { es: 'Uso', en: 'Use' },
            { es: 'Tipo de modelo', en: 'Kind of model' },
            { es: 'Qué revisar', en: 'What to check' },
          ],
          rows: [
            [
              {
                es: '**Asistente de IA** (AI assistant): explica qué es una caldera',
                en: '**AI assistant** (asistente de IA): explains what a boiler is',
              },
              {
                es: 'LLM, o multimodal si le mandan fotos',
                en: 'LLM, or multimodal if people send photos',
              },
              {
                es: 'Que la respuesta sea cierta y esté al día',
                en: 'That the answer is true and up to date',
              },
            ],
            [
              {
                es: '**Agente de servicio al cliente** (customer service agent): cambia la fecha de una visita',
                en: '**Customer service agent** (agente de servicio al cliente): changes the date of a visit',
              },
              {
                es: 'LLM conectado al sistema de reservas',
                en: 'LLM connected to the booking system',
              },
              {
                es: 'Qué puede cambiar sin que una persona lo apruebe',
                en: 'What it may change without a person’s approval',
              },
            ],
            [
              {
                es: '**Búsqueda** (search): encuentra el reloj de la estación con «algo para ver la hora»',
                en: '**Search** (búsqueda): finds the station clock from “something to tell the time”',
              },
              {
                es: 'De embeddings',
                en: 'Embedding',
              },
              {
                es: 'Que el resultado le sirva a quien busca',
                en: 'That the result is useful to the person',
              },
            ],
            [
              {
                es: '**Motor de recomendaciones** (recommendation engine): sugiere otra pieza a quien miró una campana',
                en: '**Recommendation engine** (motor de recomendaciones): suggests another object to someone who looked at a bell',
              },
              {
                es: 'De embeddings, para hallar piezas parecidas',
                en: 'Embedding, to find similar objects',
              },
              {
                es: 'Que no sugiera siempre lo mismo',
                en: 'That it doesn’t always suggest the same thing',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: '«Motor de recomendaciones» es otro nombre del sistema de recomendación (recommendation system), y la guía del examen usa los dos.[^aif-c01-domain-1][^aif-c01-domain-2] Algunos de estos sistemas aprenden de lo que la gente hizo antes: Amazon Personalize se basa, por lo general, en las interacciones de los usuarios, como sus clics.[^what-is-personalize] La página del museo es nueva y no tiene ese registro. Sí tiene la descripción de cada pieza, y con embeddings puede sugerir las parecidas desde el primer día.[^what-is-nova-2]',
            en: '“Recommendation engine” is another name for a recommendation system (sistema de recomendación), and the exam guide uses both.[^aif-c01-domain-1][^aif-c01-domain-2] Some of these systems learn from what people did before: Amazon Personalize usually relies on what users do with the items, such as clicking on them.[^what-is-personalize] The museum’s website is new and has no such record. It does have a description of each object, and with embeddings it can suggest similar ones from the first day.[^what-is-nova-2]',
          },
        },
      ],
    },
    {
      id: 'lifecycle',
      title: {
        es: 'Casi nadie entrena un modelo fundacional desde cero',
        en: 'Almost nobody trains a foundation model from scratch',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El LLM de Tomás ya tenía una historia cuando recibió su primera solicitud. La guía del examen nombra siete etapas en el ciclo de vida (lifecycle) de un modelo fundacional:[^aif-c01-domain-2]',
            en: 'Tomás’s LLM already had a history when it received his first request. The exam guide names seven stages in the lifecycle (ciclo de vida) of a foundation model:[^aif-c01-domain-2]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Selección de datos** (data selection): reunir y limpiar los ejemplos de los que aprenderá el modelo.',
              en: '**Data selection** (selección de datos): gathering and cleaning the examples the model will learn from.',
            },
            {
              es: '**Selección del modelo** (model selection): decidir el diseño y el tamaño de uno nuevo o, lo más común, elegir uno que ya existe.',
              en: '**Model selection** (selección del modelo): deciding the design and size of a new one or, more often, choosing one that already exists.',
            },
            {
              es: '**Entrenamiento previo** (pre-training): la primera parte del entrenamiento, con una enorme cantidad de datos sin etiquetar.[^what-are-foundation-models]',
              en: '**Pre-training** (entrenamiento previo): the first part of training, on an enormous amount of unlabeled data.[^what-are-foundation-models]',
            },
            {
              es: '**Ajuste fino** (fine-tuning): entrenar un poco más el modelo con ejemplos de su tarea.[^bedrock-custom-models]',
              en: '**Fine-tuning** (ajuste fino): training the model a little more on examples of your task.[^bedrock-custom-models]',
            },
            {
              es: '**Evaluación** (evaluation): medir qué tan buenas son sus respuestas, por ejemplo al compararlas con otras que una persona ya dio por buenas.',
              en: '**Evaluation** (evaluación): measuring how good its answers are, for example by comparing them with answers that a person has already approved.',
            },
            {
              es: '**Implementación** (deployment): poner el modelo en uso para que reciba casos reales.',
              en: '**Deployment** (implementación): putting the model to use so it receives real cases.',
            },
            {
              es: '**Comentarios** (feedback): reunir lo que opinan las personas y lo que muestran las mediciones, y decidir qué cambiar.',
              en: '**Feedback** (comentarios): collecting what people say and what the measurements show, and deciding what to change.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Tomás entró en la segunda etapa, con modelos que otras empresas ya habían entrenado. Se saltó la tercera, porque crear un modelo fundacional desde cero cuesta millones de dólares y entrenarlo puede tomar meses.[^what-are-foundation-models] El ajuste fino también es opcional, y se justifica cuando un buen prompt no basta. El trabajo sigue después de la última etapa: AWS recomienda medir el modelo mientras está en uso y reunir opiniones para mejorarlo.[^generative-ai-lifecycle]',
            en: 'Tomás came in at the second stage, with models that other companies had already trained. He skipped the third, because building a foundation model from scratch costs millions of dollars and training it can take months.[^what-are-foundation-models] Fine-tuning is optional too, and it makes sense when a good prompt isn’t enough. The work goes on after the last stage: AWS recommends measuring the model while it is in use and collecting opinions to improve it.[^generative-ai-lifecycle]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-observatory',
            type: 'single',
            objective: 'put-stages-foundation-model',
            prompt: {
              es: 'Un observatorio prueba dos modelos ya entrenados con 30 preguntas de sus visitantes. Compara las respuestas con las que dio su astrónoma y se queda con uno. Todavía no lo ha puesto en uso. ¿Por qué etapas pasó?',
              en: 'An observatory tries two already trained models on 30 questions from its visitors. It compares the answers with the ones its astronomer gave and keeps one of the models. It hasn’t put it to use yet. Which stages has it been through?',
            },
            options: [
              {
                id: 'selection-evaluation',
                text: {
                  es: 'Selección del modelo y evaluación',
                  en: 'Model selection and evaluation',
                },
                correct: true,
                why: {
                  es: 'Midió dos modelos que ya existían con sus propias preguntas y eligió uno. Las dos etapas suelen ir juntas.',
                  en: 'It measured two existing models on its own questions and chose one. The two stages often go together.',
                },
              },
              {
                id: 'pretraining-evaluation',
                text: {
                  es: 'Entrenamiento previo y evaluación',
                  en: 'Pre-training and evaluation',
                },
                correct: false,
                why: {
                  es: 'El entrenamiento previo lo hizo la empresa que creó cada modelo, con una enorme cantidad de datos.',
                  en: 'The company that made each model did the pre-training, on an enormous amount of data.',
                },
              },
              {
                id: 'tuning-selection',
                text: {
                  es: 'Ajuste fino y selección del modelo',
                  en: 'Fine-tuning and model selection',
                },
                correct: false,
                why: {
                  es: 'En el ajuste fino, los ejemplos cambian el modelo. Aquí las 30 preguntas sirvieron para medirlo, y los dos quedaron como estaban.',
                  en: 'In fine-tuning, the examples change the model. Here the 30 questions were used to measure, and both models stayed as they were.',
                },
              },
              {
                id: 'evaluation-deployment',
                text: {
                  es: 'Evaluación e implementación',
                  en: 'Evaluation and deployment',
                },
                correct: false,
                why: {
                  es: 'La implementación empieza cuando el modelo recibe casos reales. Ningún visitante ha recibido todavía una respuesta suya.',
                  en: 'Deployment starts when the model receives real cases. No visitor has had an answer from it yet.',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tomás hizo algo parecido con 20 textos que una traductora ya había puesto en inglés, y de dos LLM eligió el que más se acercó a esas versiones. Revisó los demás textos antes de imprimirlos, y el museo reabrió. A la semana, un ferroviario jubilado de Canadá le avisó que en su oficio ese farol no se llama «lamp», sino «signal lantern». Tomás agregó la palabra a las instrucciones y volvió a pedir los textos de los faroles.',
            en: 'Tomás did something similar with 20 labels that a translator had already put into English, and of two LLMs he chose the one that came closest to hers. He checked the rest before printing them, and the museum reopened. A week later, a retired railway worker from Canada told him that in his trade that object is a “signal lantern”, not a “lamp”. Tomás added it to the instructions and asked for those labels again.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Usar un modelo no lo entrena',
            en: 'Using a model doesn’t train it',
          },
          body: {
            es: 'El modelo no aprendió la palabra del visitante. La recibe en cada prompt, y sin esa línea puede volver a escribir «lamp». Lo que aprendió solo cambia si alguien lo entrena otra vez, por ejemplo con un ajuste fino.[^bedrock-key-terms] Un comentario sirve cuando una persona hace algo con él: mejorar el prompt, ajustar el modelo o elegir otro.',
            en: 'The model didn’t learn the visitor’s word. It receives it in each prompt, and without that line it may write “lamp” again. What it learned only changes if someone trains it again, for example with fine-tuning.[^bedrock-key-terms] Feedback helps when a person does something with it: improve the prompt, tune the model or choose another one.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: '«Refinamiento» es el ajuste fino',
            en: '“Refinamiento” means fine-tuning',
          },
          body: {
            es: 'La guía del examen en español llama «refinamiento» al ajuste fino (fine-tuning). Las otras seis etapas tienen ahí los mismos nombres que en esta lección.[^aif-c01-domain-2-es]',
            en: 'The Spanish exam guide calls fine-tuning “refinamiento”, while this lesson says “ajuste fino”. The other six stages have the same Spanish names there as here.[^aif-c01-domain-2-es]',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un modelo fundacional aprende de una enorme cantidad de datos variados y recibe cada tarea en el prompt. Para pedirle otra tarea, empiece por escribir otro prompt.',
      en: 'A foundation model learns from an enormous amount of varied data and receives each task in the prompt. To ask it for another task, start by writing another prompt.',
    },
    {
      es: 'Un LLM es una clase de modelo fundacional. Aprendió a predecir el token que sigue, y la atención le permite relacionar palabras que están separadas.',
      en: 'An LLM is one class of foundation model. It learned to predict the next token, and attention lets it relate words that aren’t side by side.',
    },
    {
      es: 'Para reconocer un tipo de modelo, mire qué entra y qué sale. De un LLM sale texto; de uno de difusión, una imagen o un video; de uno de embeddings, un vector.',
      en: 'To recognize a kind of model, look at what goes in and what comes out. An LLM gives text, a diffusion model gives an image or a video, and an embedding model gives a vector.',
    },
    {
      es: 'Un modelo multimodal maneja más de un tipo de datos. Puede recibir imágenes y entregar solo texto.',
      en: 'A multimodal model handles more than one type of data. It can take images and return only text.',
    },
    {
      es: 'Un modelo de difusión empieza con ruido y lo quita por pasos, guiado por el prompt. Con otro ruido inicial sale otra imagen.',
      en: 'A diffusion model starts with noise and removes it in steps, guided by the prompt. A different starting noise gives a different image.',
    },
    {
      es: 'Las etapas son selección de datos, selección del modelo, entrenamiento previo, ajuste fino, evaluación, implementación y comentarios. Quien parte de un modelo ya entrenado se salta el entrenamiento previo, y usar el modelo no lo entrena.',
      en: 'The stages are data selection, model selection, pre-training, fine-tuning, evaluation, deployment and feedback. If you start from an already trained model, you skip pre-training, and using the model doesn’t train it.',
    },
  ],
  terms: [
    {
      id: 'foundation-model',
      term: { es: 'modelo fundacional (FM)', en: 'foundation model (FM)' },
      definition: {
        es: 'Modelo entrenado con una enorme cantidad de datos variados, que sirve para muchas tareas.',
        en: 'A model trained on an enormous amount of varied data, which can do many tasks.',
      },
    },
    {
      id: 'transformer',
      term: { es: 'transformador', en: 'transformer' },
      definition: {
        es: 'Diseño de red neuronal basado en la atención, que calcula cuánto importa cada parte del texto para interpretar las demás. Es el que usan los LLM.',
        en: 'A neural network design built on attention, which works out how much each part of the text matters for interpreting the rest. It is the design LLMs use.',
      },
    },
    {
      id: 'multimodal-model',
      term: { es: 'modelo multimodal', en: 'multimodal model' },
      definition: {
        es: 'Modelo que recibe o produce más de un tipo de datos, como texto e imágenes.',
        en: 'A model that takes in or produces more than one type of data, such as text and images.',
      },
    },
    {
      id: 'diffusion-model',
      term: { es: 'modelo de difusión', en: 'diffusion model' },
      definition: {
        es: 'Modelo que crea una imagen o un video a partir de ruido. Quita el ruido por pasos, guiado por el prompt.',
        en: 'A model that creates an image or a video out of noise. It removes the noise in steps, guided by the prompt.',
      },
    },
    {
      id: 'embedding-model',
      term: { es: 'modelo de embeddings', en: 'embedding model' },
      definition: {
        es: 'Modelo que convierte un texto, una imagen u otro dato en un vector, para comparar significados. No escribe respuestas.',
        en: 'A model that turns a text, an image or other data into a vector, for comparing meanings. It doesn’t write answers.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-umbrella-fabric',
      type: 'single',
      objective: 'explain-foundation-model-do',
      prompt: {
        es: 'Gael revisa telas en una fábrica de paraguas. Su modelo aprendió de 20,000 fotos marcadas «sana» o «con defecto», y contesta con una de las dos. Gael quiere que ese mismo modelo redacte el reclamo para el proveedor. ¿Qué va a pasar?',
        en: 'Gael checks fabric in an umbrella factory. His model learned from 20,000 photos marked “good” or “faulty”, and it answers with one of the two. Gael wants that same model to write the complaint to the supplier. What will happen?',
      },
      hint: {
        es: 'Piense en las únicas respuestas que ese modelo aprendió a dar.',
        en: 'Think about the only answers that model learned to give.',
      },
      options: [
        {
          id: 'two-labels',
          text: {
            es: 'No podrá, porque solo aprendió a contestar «sana» o «con defecto».',
            en: 'It won’t be able to, because it only learned to answer “good” or “faulty”.',
          },
          correct: true,
          why: {
            es: 'Es un modelo tradicional, entrenado para una sola tarea. Gael puede pedirle el reclamo a un modelo fundacional.',
            en: 'It is a traditional model, trained for a single task. Gael can ask a foundation model to write the complaint.',
          },
        },
        {
          id: 'clear-prompt',
          text: {
            es: 'Podrá, si Gael le explica el reclamo en un prompt bien escrito.',
            en: 'It will be able to, if Gael explains it in a well-written prompt.',
          },
          correct: false,
          why: {
            es: 'Este modelo ni siquiera recibe texto: entra una foto y sale una de dos respuestas. Pedir otra tarea con un prompt funciona con un modelo fundacional.',
            en: 'This model doesn’t even take text: a photo goes in and one of two answers comes out. Asking for another task with a prompt works with a foundation model.',
          },
        },
        {
          id: 'many-photos',
          text: {
            es: 'Podrá, porque 20,000 fotos bastan para saber mucho de telas.',
            en: 'It will be able to, because 20,000 photos teach a lot about fabric.',
          },
          correct: false,
          why: {
            es: 'Tener muchos ejemplos ayuda en la tarea que esos ejemplos enseñan. Ninguna de las fotos muestra cómo se escribe un reclamo.',
            en: 'Many examples help with the task those examples teach. None of the photos shows how a complaint is written.',
          },
        },
        {
          id: 'more-faulty',
          text: {
            es: 'No podrá hasta que vea más fotos de telas con defecto.',
            en: 'It won’t be able to until it sees more photos of faulty fabric.',
          },
          correct: false,
          why: {
            es: 'Con más fotos podría distinguir mejor los defectos. Seguiría dando una de sus dos respuestas.',
            en: 'With more photos it might tell faults apart better. It would still give one of its two answers.',
          },
        },
      ],
    },
    {
      id: 'practice-animal-track',
      type: 'single',
      objective: 'tell-apart-llm-multimodal',
      prompt: {
        es: 'Hortensia guía caminatas. En una aplicación sube la foto de una huella, escribe «¿De qué animal es?» y recibe un párrafo que describe la huella y nombra al animal. Detrás hay un solo modelo. ¿De qué tipo es?',
        en: 'Hortensia leads hikes. In an app she uploads a photo of a track, types “What animal is this from?” and gets a paragraph that describes the track and names the animal. There is a single model behind it. What kind is it?',
      },
      hint: {
        es: 'Anote qué entró y qué salió.',
        en: 'Write down what went in and what came out.',
      },
      options: [
        {
          id: 'multimodal',
          text: {
            es: 'Multimodal, porque recibe juntas la foto y la pregunta.',
            en: 'Multimodal, because it takes the photo and the question together.',
          },
          correct: true,
          why: {
            es: 'Entran dos tipos de datos, imagen y texto. El párrafo puede equivocarse de animal, así que conviene comprobarlo.',
            en: 'Two types of data go in, image and text. The paragraph may name the wrong animal, so it is worth checking.',
          },
        },
        {
          id: 'diffusion',
          text: {
            es: 'De difusión, porque es el tipo que trabaja con imágenes.',
            en: 'Diffusion, because that is the kind that works with images.',
          },
          correct: false,
          why: {
            es: 'Un modelo de difusión crea imágenes. Aquí la imagen entra, y lo que sale es un texto.',
            en: 'A diffusion model creates images. Here the image goes in, and what comes out is text.',
          },
        },
        {
          id: 'text-only',
          text: {
            es: 'Un LLM de solo texto, porque la respuesta es un párrafo.',
            en: 'A text-only LLM, because the answer is a paragraph.',
          },
          correct: false,
          why: {
            es: 'Lo que sale coincide, pero lo que entra no. Sin recibir la foto, ese modelo no podría describir esta huella.',
            en: 'What comes out matches, but what goes in doesn’t. Without the photo, that model couldn’t describe this track.',
          },
        },
        {
          id: 'embedding',
          text: {
            es: 'De embeddings, porque compara la huella con las de otros animales.',
            en: 'Embedding, because it compares the track with those of other animals.',
          },
          correct: false,
          why: {
            es: 'Un modelo de embeddings entrega un vector. Otro modelo tendría que escribir el párrafo.',
            en: 'An embedding model returns a vector. Another model would have to write the paragraph.',
          },
        },
      ],
    },
    {
      id: 'practice-not-an-llm',
      type: 'single',
      objective: 'tell-apart-llm-multimodal',
      prompt: {
        es: 'Ignacio lee sobre un modelo que aprendió de una enorme cantidad de imágenes muy variadas y que crea logotipos, paisajes y retratos. Un compañero le dice: «No es un modelo fundacional, porque no es un LLM». ¿Qué le puede contestar Ignacio?',
        en: 'Ignacio reads about a model that learned from an enormous number of very varied images and creates logos, landscapes and portraits. A coworker tells him: “It isn’t a foundation model, because it isn’t an LLM.” What can Ignacio answer?',
      },
      hint: {
        es: 'Recuerde cuál de los dos nombres es más amplio.',
        en: 'Remember which of the two names is broader.',
      },
      options: [
        {
          id: 'one-class',
          text: {
            es: 'Que los LLM son solo una clase de modelo fundacional, la que trabaja con el lenguaje.',
            en: 'That LLMs are only one class of foundation model, the one that works with language.',
          },
          correct: true,
          why: {
            es: 'Este modelo aprendió de datos variados y hace varias tareas, que es lo que define a un modelo fundacional. Su especialidad son las imágenes.',
            en: 'This model learned from varied data and does several tasks, which is what defines a foundation model. It specializes in images.',
          },
        },
        {
          id: 'always-text',
          text: {
            es: 'Que tiene razón, porque los modelos fundacionales trabajan con texto.',
            en: 'That he is right, because foundation models work with text.',
          },
          correct: false,
          why: {
            es: 'También hay modelos fundacionales que crean imágenes o entregan embeddings.[^bedrock-key-terms]',
            en: 'There are also foundation models that create images or return embeddings.[^bedrock-key-terms]',
          },
        },
        {
          id: 'reads-prompts',
          text: {
            es: 'Que sí es un LLM, porque entiende las frases con que se le pide una imagen.',
            en: 'That it is an LLM, because it understands the sentences that ask for an image.',
          },
          correct: false,
          why: {
            es: 'Recibir una frase no lo convierte en LLM. Un LLM lee texto y escribe texto, y de este modelo salen imágenes.',
            en: 'Taking in a sentence doesn’t make it an LLM. An LLM reads text and writes text, and this model produces images.',
          },
        },
        {
          id: 'after-own-training',
          text: {
            es: 'Que será fundacional cuando ellos lo entrenen con imágenes propias.',
            en: 'That it will be one once they train it on images of their own.',
          },
          correct: false,
          why: {
            es: 'Eso sería un ajuste fino. El modelo ya es fundacional antes de hacerlo.',
            en: 'That would be fine-tuning. It is already a foundation model before they do it.',
          },
        },
      ],
    },
    {
      id: 'practice-dance-costumes',
      type: 'single',
      objective: 'choose-kind-model-suits',
      prompt: {
        es: 'Jacinta cuida los 3,000 trajes de una compañía de danza. Cada uno tiene una descripción escrita, y no hay fotos. Quiere abrir un traje en la pantalla y ver los cinco que más se le parecen. ¿Qué tipo de modelo le conviene?',
        en: 'Jacinta looks after the 3,000 costumes of a dance company. Each one has a written description, and there are no photos. She wants to open a costume on the screen and see the five most similar ones. What kind of model suits her?',
      },
      hint: {
        es: 'Jacinta no necesita un texto ni una imagen nuevos. Necesita comparar.',
        en: 'Jacinta doesn’t need a new text or a new image. She needs to compare.',
      },
      options: [
        {
          id: 'embedding',
          text: {
            es: 'Uno de embeddings, que da un vector por cada descripción.',
            en: 'An embedding model, which gives one vector for each description.',
          },
          correct: true,
          why: {
            es: 'Los trajes con descripciones parecidas tendrán vectores cercanos, aunque una diga «capa» y otra, «manto».',
            en: 'Costumes with similar descriptions will have vectors close together, even if one says “cloak” and another says “cape”.',
          },
        },
        {
          id: 'diffusion',
          text: {
            es: 'Uno de difusión, que puede dibujar cinco trajes parecidos al primero.',
            en: 'A diffusion model, which can draw five costumes similar to the first.',
          },
          correct: false,
          why: {
            es: 'Serían cinco trajes que no existen. Jacinta quiere encontrar los que ya tiene.',
            en: 'Those would be five costumes that don’t exist. Jacinta wants to find the ones she already has.',
          },
        },
        {
          id: 'llm',
          text: {
            es: 'Un LLM, que puede escribir cinco descripciones parecidas a la primera.',
            en: 'An LLM, which can write five descriptions similar to the first.',
          },
          correct: false,
          why: {
            es: 'Serían descripciones nuevas. Ninguna correspondería a un traje de la compañía.',
            en: 'Those would be new descriptions. None of them would match a costume the company owns.',
          },
        },
        {
          id: 'multimodal',
          text: {
            es: 'Uno multimodal, porque un traje tiene color, tela y forma a la vez.',
            en: 'A multimodal one, because a costume has color, fabric and shape all at once.',
          },
          correct: false,
          why: {
            es: '«Multimodal» habla de tipos de datos, como texto e imágenes. El color, la tela y la forma están aquí en un solo tipo: texto.',
            en: '“Multimodal” is about types of data, such as text and images. Here the color, the fabric and the shape all come in one type: text.',
          },
        },
      ],
    },
    {
      id: 'practice-film-festival',
      type: 'multiple',
      objective: 'choose-kind-model-suits',
      prompt: {
        es: 'Un festival de cine tiene cinco tareas y, por ahora, un LLM que solo recibe y entrega texto. ¿Qué dos tareas puede hacer ese modelo? Elija dos.',
        en: 'A film festival has five tasks and, for now, one LLM that only takes and returns text. Which two tasks can that model do? Choose two.',
      },
      hint: {
        es: 'Busque las tareas en las que entra texto y también sale texto.',
        en: 'Look for the tasks where text goes in and text comes out.',
      },
      options: [
        {
          id: 'translate-synopses',
          text: {
            es: 'Poner en portugués el resumen escrito de cada película',
            en: 'Putting the written summary of each film into Portuguese',
          },
          correct: true,
          why: {
            es: 'Entra texto en un idioma y sale texto en otro.',
            en: 'One language goes in and another comes out, and both are text.',
          },
        },
        {
          id: 'schedule-page',
          text: {
            es: 'Escribir el código de la página de horarios',
            en: 'Writing the code for the schedule page',
          },
          correct: true,
          why: {
            es: 'El código también es texto. Antes de publicar la página hay que probarla.',
            en: 'Code is text too. Someone has to try the page before it is published.',
          },
        },
        {
          id: 'festival-poster',
          text: {
            es: 'Crear la imagen del afiche a partir de una frase',
            en: 'Creating the poster image from a sentence',
          },
          correct: false,
          why: {
            es: 'Tiene que salir una imagen. Para eso sirve un modelo de difusión.',
            en: 'An image has to come out. A diffusion model can do that.',
          },
        },
        {
          id: 'guest-photos',
          text: {
            es: 'Describir a los invitados que aparecen en las fotos',
            en: 'Describing the guests who appear in the photos',
          },
          correct: false,
          why: {
            es: 'Entra una foto, y este modelo no la recibe. Haría falta uno multimodal.',
            en: 'A photo goes in, and this model doesn’t take it. It would need a multimodal one.',
          },
        },
        {
          id: 'spoken-program',
          text: {
            es: 'Leer el programa en voz alta en la línea telefónica',
            en: 'Reading the program out loud on the phone line',
          },
          correct: false,
          why: {
            es: 'Tiene que salir audio. Eso lo hace un modelo de voz o un servicio que lea textos.',
            en: 'Audio has to come out. That takes a speech model or a service that reads text aloud.',
          },
        },
      ],
    },
    {
      id: 'practice-next-stage',
      type: 'single',
      objective: 'put-stages-foundation-model',
      prompt: {
        es: 'Un instituto de lenguas va a crear desde cero un modelo fundacional. Ya reunió y limpió una enorme cantidad de textos, y ya decidió el diseño y el tamaño del modelo. ¿Qué etapa sigue?',
        en: 'A language institute is going to build a foundation model from scratch. It has gathered and cleaned an enormous amount of text, and has decided the design and size of the model. Which stage comes next?',
      },
      hint: {
        es: 'El modelo todavía no ha aprendido nada.',
        en: 'The model hasn’t learned anything yet.',
      },
      options: [
        {
          id: 'pretraining',
          text: {
            es: 'El entrenamiento previo, con todos esos textos',
            en: 'Pre-training, on all those texts',
          },
          correct: true,
          why: {
            es: 'Ahí aprende los patrones del lenguaje. Es una etapa larga y cara,[^what-are-foundation-models] y quien parte de un modelo ya entrenado se la ahorra.',
            en: 'That is where it learns the patterns of the language. It is a long and expensive stage,[^what-are-foundation-models] and anyone who starts from a trained model skips it.',
          },
        },
        {
          id: 'fine-tuning',
          text: {
            es: 'El ajuste fino, con ejemplos de una tarea concreta',
            en: 'Fine-tuning, on examples of one specific task',
          },
          correct: false,
          why: {
            es: 'El ajuste fino entrena un poco más un modelo que ya aprendió. Este todavía no tiene nada que ajustar.',
            en: 'Fine-tuning trains a little more a model that has already learned. This one has nothing to tune yet.',
          },
        },
        {
          id: 'evaluation',
          text: {
            es: 'La evaluación, con preguntas que el instituto ya respondió',
            en: 'Evaluation, on questions the institute has already answered',
          },
          correct: false,
          why: {
            es: 'Para medir respuestas hace falta un modelo que ya pueda darlas.',
            en: 'Measuring answers takes a model that can already give them.',
          },
        },
        {
          id: 'feedback',
          text: {
            es: 'Los comentarios, con la opinión de los primeros usuarios',
            en: 'Feedback, with the opinion of the first users',
          },
          correct: false,
          why: {
            es: 'Los comentarios llegan cuando la gente ya usa el modelo, después de la implementación.',
            en: 'Feedback comes when people are already using the model, after deployment.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-poem-and-dates',
      type: 'single',
      objective: 'explain-foundation-model-do',
      prompt: {
        es: 'Un modelo fundacional escribe un poema sobre un faro y después saca las fechas de una carta. Nadie lo entrenó para ninguno de esos dos trabajos en particular. ¿Por qué puede hacerlos?',
        en: 'A foundation model writes a poem about a lighthouse and then pulls the dates out of a letter. Nobody trained it for either of those jobs in particular. Why can it do them?',
      },
      options: [
        {
          id: 'varied-patterns',
          text: {
            es: 'Aprendió patrones de datos muy variados y recibe cada tarea en el prompt.',
            en: 'It learned patterns from very varied data and receives each task in the prompt.',
          },
          correct: true,
          why: {
            es: 'Para predecir cómo siguen millones de textos distintos, tuvo que aprender cómo se escriben poemas, cartas y muchas otras cosas.',
            en: 'To predict how millions of different texts go on, it had to learn how poems, letters and many other things are written.',
          },
        },
        {
          id: 'inner-programs',
          text: {
            es: 'Tiene adentro un programa pequeño para cada tarea.',
            en: 'It has a small program inside for each task.',
          },
          correct: false,
          why: {
            es: 'Nadie programó esas tareas. Hay un solo modelo, y lo que cambia es lo que se le pide.',
            en: 'Nobody programmed those tasks. There is a single model, and what changes is what you ask of it.',
          },
        },
        {
          id: 'trains-each-time',
          text: {
            es: 'Vuelve a entrenarse cada vez que alguien le pide una tarea distinta.',
            en: 'It trains again each time someone asks it for a different task.',
          },
          correct: false,
          why: {
            es: 'Entrenar un modelo así puede tomar meses.[^what-are-foundation-models] Contestar una solicitud no repite ese trabajo ni cambia lo que aprendió.',
            en: 'Training a model like this can take months.[^what-are-foundation-models] Answering a request doesn’t repeat that work or change what it learned.',
          },
        },
        {
          id: 'copies-from-web',
          text: {
            es: 'Busca en internet un trabajo parecido ya hecho y entrega una copia.',
            en: 'It looks online for a similar job already done and hands over a copy.',
          },
          correct: false,
          why: {
            es: 'El modelo escribe el poema token por token, y puede hacerlo sin consultar internet.',
            en: 'The model writes the poem token by token, and it can do that without going online.',
          },
        },
      ],
    },
    {
      id: 'quiz-garden-steps',
      type: 'single',
      objective: 'tell-apart-llm-multimodal',
      prompt: {
        es: 'Una ilustradora le pide a un modelo de difusión «Un jardín con una fuente». En el paso 0 ve puntos al azar, y en el 30, un jardín. ¿Qué hizo el modelo entre esos dos pasos?',
        en: 'An illustrator asks a diffusion model for “A garden with a fountain”. At step 0 she sees random dots, and at step 30, a garden. What did the model do in between?',
      },
      options: [
        {
          id: 'removed-noise',
          text: {
            es: 'Quitó ruido poco a poco hasta formar una imagen nueva.',
            en: 'It removed noise little by little until it formed a new image.',
          },
          correct: true,
          why: {
            es: 'En cada paso calculó cuánto ruido había y quitó una parte, guiado por el prompt. Con otros puntos al comienzo, el jardín habría sido otro.',
            en: 'At each step it worked out how much noise there was and removed part of it, guided by the prompt. With other dots at the start, it would have been another garden.',
          },
        },
        {
          id: 'uncovered-photo',
          text: {
            es: 'Destapó una foto que estaba debajo de los puntos.',
            en: 'It uncovered a photo that was under the dots.',
          },
          correct: false,
          why: {
            es: 'Debajo de los puntos no había nada. El ruido inicial sale al azar, y la imagen se forma durante los pasos.',
            en: 'There was nothing under the dots. The starting noise is random, and the image takes shape during the steps.',
          },
        },
        {
          id: 'joined-photos',
          text: {
            es: 'Juntó pedazos de varias fotos hasta completar un jardín.',
            en: 'It joined pieces of several photos until it completed a garden.',
          },
          correct: false,
          why: {
            es: 'El modelo no recorta fotos. Usa patrones que aprendió de muchas imágenes, como la forma habitual de una fuente.',
            en: 'The model doesn’t cut up photos. It uses patterns learned from many images, such as the usual shape of a fountain.',
          },
        },
        {
          id: 'wrote-then-drew',
          text: {
            es: 'Describió el jardín palabra por palabra y al final lo dibujó.',
            en: 'It described the garden word by word and drew it at the end.',
          },
          correct: false,
          why: {
            es: 'Escribir palabra por palabra se parece a lo que hace un LLM. Aquí la imagen aparece desde los primeros pasos, todavía con ruido.',
            en: 'Writing word by word is close to what an LLM does. Here the image appears from the early steps, still full of noise.',
          },
        },
      ],
    },
    {
      id: 'quiz-which-are-multimodal',
      type: 'multiple',
      objective: 'tell-apart-llm-multimodal',
      prompt: {
        es: 'Una empresa describe cinco modelos. ¿Qué dos son multimodales? Elija dos.',
        en: 'A company describes five models. Which two are multimodal? Choose two.',
      },
      options: [
        {
          id: 'floor-plan',
          text: {
            es: 'Recibe el plano de una casa y una pregunta escrita, y contesta con un párrafo.',
            en: 'It takes the floor plan of a house and a written question, and answers with a paragraph.',
          },
          correct: true,
          why: {
            es: 'El plano es una imagen y la pregunta es texto. Son dos tipos de datos.',
            en: 'The plan is an image and the question is text. Those are two types of data.',
          },
        },
        {
          id: 'video-summary',
          text: {
            es: 'Recibe un video y sus notas escritas, y redacta un resumen.',
            en: 'It takes a video and its written notes, and writes a summary.',
          },
          correct: true,
          why: {
            es: 'Trabaja con video y con texto en la misma solicitud. No crea imágenes, y no le hace falta para ser multimodal.',
            en: 'It works with video and with text in the same request. It doesn’t create images, and it doesn’t need to in order to be multimodal.',
          },
        },
        {
          id: 'many-languages',
          text: {
            es: 'Recibe una carta en quechua y la entrega en español, francés e inglés.',
            en: 'It takes a letter in Quechua and returns it in Spanish, French and English.',
          },
          correct: false,
          why: {
            es: 'Maneja varios idiomas, y todos llegan como texto. Eso es ser multilingüe.',
            en: 'It handles several languages, and they all come as text. That makes it multilingual.',
          },
        },
        {
          id: 'many-tasks',
          text: {
            es: 'Recibe el texto de un contrato y puede resumirlo, corregirlo o traducirlo.',
            en: 'It takes the text of a contract and can sum it up, correct it or translate it.',
          },
          correct: false,
          why: {
            es: 'Hacer muchas tareas es propio de un modelo fundacional. Aquí entra texto y sale texto en todas.',
            en: 'Doing many tasks is typical of a foundation model. Here text goes in and text comes out in all of them.',
          },
        },
        {
          id: 'long-text',
          text: {
            es: 'Recibe una novela completa en una sola solicitud y escribe la reseña.',
            en: 'It takes a whole novel in a single request and writes the review.',
          },
          correct: false,
          why: {
            es: 'Una novela es mucho texto, pero sigue siendo un solo tipo de datos.',
            en: 'A novel is a lot of text, but it is still one type of data.',
          },
        },
      ],
    },
    {
      id: 'quiz-old-buttons',
      type: 'single',
      objective: 'choose-kind-model-suits',
      prompt: {
        es: 'Un club tiene fotos de 800 botones antiguos, sin ninguna descripción. Quiere que cualquiera pueda subir a su página la foto de un botón y ver los más parecidos. Va a usar un modelo de embeddings que solo recibe texto. ¿Qué le falta?',
        en: 'A club has photos of 800 antique buttons, with no descriptions. It wants anyone to be able to upload a photo of a button to its website and see the most similar ones. It is going to use an embedding model that only takes text. What is missing?',
      },
      options: [
        {
          id: 'describe-photos',
          text: {
            es: 'Un modelo multimodal que describa cada foto con palabras',
            en: 'A multimodal model that describes each photo in words',
          },
          correct: true,
          why: {
            es: 'Las descripciones sí entran en el modelo de embeddings. Cada modelo entrega lo que el siguiente recibe.',
            en: 'The descriptions do go into the embedding model. Each model returns what the next one takes.',
          },
        },
        {
          id: 'redraw-photos',
          text: {
            es: 'Un modelo de difusión que vuelva a dibujar cada botón con más detalle',
            en: 'A diffusion model that draws each button again in more detail',
          },
          correct: false,
          why: {
            es: 'Saldrían más imágenes, y el modelo de embeddings seguiría sin poder recibirlas.',
            en: 'More images would come out, and the embedding model still couldn’t take them.',
          },
        },
        {
          id: 'text-llm',
          text: {
            es: 'Un LLM de solo texto que escriba la descripción de cada foto',
            en: 'A text-only LLM that writes the description of each photo',
          },
          correct: false,
          why: {
            es: 'Escribir la descripción es lo que hace falta, pero ese modelo no recibe la foto que tiene que describir.',
            en: 'Writing the description is what is needed, but that model doesn’t take the photo it has to describe.',
          },
        },
        {
          id: 'more-photos',
          text: {
            es: 'Más fotos, para que el modelo de embeddings aprenda a verlas',
            en: 'More photos, so that the embedding model learns to see them',
          },
          correct: false,
          why: {
            es: 'Recibir fotos no lo entrena. Lo que puede recibir un modelo depende de cómo lo crearon.',
            en: 'Being sent photos doesn’t train it. What a model can take depends on how it was built.',
          },
        },
      ],
    },
    {
      id: 'quiz-board-games',
      type: 'single',
      objective: 'choose-kind-model-suits',
      prompt: {
        es: 'Mañana abre una página que presta juegos de mesa. Tiene una descripción escrita de cada uno de sus 600 juegos y todavía ningún préstamo. Quiere sugerir, junto a cada juego, otros que se le parezcan. ¿Qué puede usar desde el primer día?',
        en: 'A website that lends board games opens tomorrow. It has a written description of each of its 600 games and no loans yet. Next to each game, it wants to suggest others like it. What can it use from the first day?',
      },
      options: [
        {
          id: 'compare-descriptions',
          text: {
            es: 'Los embeddings de las descripciones, para comparar los juegos',
            en: 'The embeddings of the descriptions, to compare the games',
          },
          correct: true,
          why: {
            es: 'El parecido sale de los textos, que ya existen. No hace falta que nadie haya pedido un juego.',
            en: 'The similarity comes from the texts, which already exist. Nobody needs to have borrowed a game.',
          },
        },
        {
          id: 'learn-from-loans',
          text: {
            es: 'Un modelo que aprenda de lo que ya pidió prestado cada persona',
            en: 'A model that learns from what each person has already borrowed',
          },
          correct: false,
          why: {
            es: 'Servirá más adelante. El primer día no hay ningún préstamo del que aprender.',
            en: 'It will help later. On the first day there are no loans to learn from.',
          },
        },
        {
          id: 'train-from-scratch',
          text: {
            es: 'Un modelo fundacional entrenado desde cero con las 600 descripciones',
            en: 'A foundation model trained from scratch on the 600 descriptions',
          },
          correct: false,
          why: {
            es: 'Un modelo fundacional aprende de una enorme cantidad de datos variados. Con 600 textos no aprendería casi nada.',
            en: 'A foundation model learns from an enormous amount of varied data. With 600 texts it would learn almost nothing.',
          },
        },
        {
          id: 'invent-similar',
          text: {
            es: 'Un modelo de difusión que cree la imagen de un juego parecido',
            en: 'A diffusion model that creates the image of a similar game',
          },
          correct: false,
          why: {
            es: 'La persona vería un juego que nadie le puede prestar. Recomendar es elegir entre los que hay.',
            en: 'The person would see a game nobody can lend. Recommending means choosing among the ones there are.',
          },
        },
      ],
    },
    {
      id: 'quiz-hammock-stages',
      type: 'single',
      objective: 'put-stages-foundation-model',
      prompt: {
        es: 'Un taller de hamacas quiere que un modelo describa sus diseños con el estilo de la marca. Ya eligió uno entrenado por otra empresa y comprobó que un buen prompt no basta. ¿En qué orden van las etapas que siguen?',
        en: 'A hammock workshop wants a model to describe its designs in the style of the brand. It has chosen one trained by another company and found that a good prompt isn’t enough. In what order do the next stages go?',
      },
      options: [
        {
          id: 'tune-evaluate-deploy',
          text: {
            es: 'Ajuste fino, evaluación, implementación y comentarios',
            en: 'Fine-tuning, evaluation, deployment and feedback',
          },
          correct: true,
          why: {
            es: 'Primero cambia el modelo, después mide cómo responde y solo entonces lo pone en uso. Los comentarios de los clientes pueden llevarlo otra vez al ajuste fino.',
            en: 'The workshop first changes the model, then measures how well it answers, and only then puts it to use. Feedback from customers may take it back to fine-tuning.',
          },
        },
        {
          id: 'pretrain-first',
          text: {
            es: 'Entrenamiento previo, ajuste fino, evaluación e implementación',
            en: 'Pre-training, fine-tuning, evaluation and deployment',
          },
          correct: false,
          why: {
            es: 'El entrenamiento previo ya lo hizo la empresa que creó el modelo. Repetirlo sería empezar uno nuevo.',
            en: 'The company that created the model already did the pre-training. Doing it again would mean starting a new one.',
          },
        },
        {
          id: 'deploy-before-evaluating',
          text: {
            es: 'Ajuste fino, implementación, evaluación y comentarios',
            en: 'Fine-tuning, deployment, evaluation and feedback',
          },
          correct: false,
          why: {
            es: 'Los clientes leerían descripciones de un modelo que nadie ha medido. Un ajuste fino también puede salir mal.',
            en: 'Customers would read descriptions from a model nobody has measured. Fine-tuning can go wrong too.',
          },
        },
        {
          id: 'evaluate-before-tuning',
          text: {
            es: 'Evaluación, ajuste fino, implementación y comentarios',
            en: 'Evaluation, fine-tuning, deployment and feedback',
          },
          correct: false,
          why: {
            es: 'El ajuste fino cambia el modelo. Lo que se midió antes no dice cómo responde la versión nueva, que es la que leerán los clientes.',
            en: 'Fine-tuning changes the model. What was measured before doesn’t say how the new version answers, and that is the one customers will read.',
          },
        },
      ],
    },
    {
      id: 'quiz-go-kart-marks',
      type: 'single',
      objective: 'put-stages-foundation-model',
      prompt: {
        es: 'El asistente de una pista de karts usa un LLM ya entrenado. Los clientes marcaron 40 respuestas como malas, y nadie ha hecho nada con esas marcas. ¿Qué pasará con las próximas respuestas?',
        en: 'The assistant at a go-kart track uses an already trained LLM. Customers marked 40 answers as bad, and nobody has done anything with those marks. What will happen to the next answers?',
      },
      options: [
        {
          id: 'until-someone-acts',
          text: {
            es: 'No mejorarán hasta que alguien use las marcas para cambiar algo.',
            en: 'They won’t improve until someone uses the marks to change something.',
          },
          correct: true,
          why: {
            es: 'El equipo puede leer esas respuestas y corregir el prompt, ajustar el modelo o elegir otro.',
            en: 'The team can read those answers and correct the prompt, tune the model or choose another one.',
          },
        },
        {
          id: 'improve-alone',
          text: {
            es: 'Mejorarán poco a poco, porque el modelo aprende de cada marca.',
            en: 'They will improve slowly, because the model learns from each mark.',
          },
          correct: false,
          why: {
            es: 'Usar un modelo no lo entrena. Las marcas están guardadas en la aplicación, y el modelo nunca las recibió.',
            en: 'Using a model doesn’t train it. The marks are saved in the application, and the model never received them.',
          },
        },
        {
          id: 'improve-with-volume',
          text: {
            es: 'Mejorarán por sí solas cuando las marcas lleguen a ser miles.',
            en: 'They will improve on their own once there are thousands of marks.',
          },
          correct: false,
          why: {
            es: 'Mil marcas pueden servir para un ajuste fino, si alguien las revisa y entrena el modelo con ellas.',
            en: 'A thousand marks can be useful for fine-tuning, if someone reviews them and trains the model on them.',
          },
        },
        {
          id: 'get-worse',
          text: {
            es: 'Empeorarán, porque el modelo acumula respuestas malas.',
            en: 'They will get worse, because the model piles up bad answers.',
          },
          correct: false,
          why: {
            es: 'El modelo no guarda lo que contestó. Lo que aprendió en el entrenamiento sigue igual.',
            en: 'The model doesn’t keep what it answered. What it learned in training is still the same.',
          },
        },
      ],
    },
    {
      id: 'quiz-who-fine-tunes',
      type: 'single',
      objective: 'put-stages-foundation-model',
      prompt: {
        es: 'Cuatro equipos trabajan con modelos fundacionales. ¿Cuál está haciendo un ajuste fino?',
        en: 'Four teams work with foundation models. Which one is fine-tuning a model?',
      },
      options: [
        {
          id: 'more-training',
          text: {
            es: 'Uno que cambia un modelo que ya existe entrenándolo con 2,000 respuestas de su oficina',
            en: 'One that changes an existing model by training it on 2,000 answers from its office',
          },
          correct: true,
          why: {
            es: 'Entrena un poco más el modelo con ejemplos de su tarea. Después tiene que evaluarlo otra vez.',
            en: 'It trains the model a little more on examples of its task. Afterward, it has to evaluate it again.',
          },
        },
        {
          id: 'examples-in-prompt',
          text: {
            es: 'Uno que agrega a cada prompt dos respuestas de su oficina, para que el modelo las imite',
            en: 'One that adds two answers from its office to each prompt, so that the model imitates them',
          },
          correct: false,
          why: {
            es: 'Mejora el prompt, y el modelo queda como estaba. Conviene probarlo antes de pagar un ajuste fino.',
            en: 'It is improving the prompt, and the model stays as it was. That is worth trying before paying for fine-tuning.',
          },
        },
        {
          id: 'comparing-models',
          text: {
            es: 'Uno que hace las mismas 50 preguntas a tres modelos y cuenta cuántas acierta cada uno',
            en: 'One that asks three models the same 50 questions and counts how many each gets right',
          },
          correct: false,
          why: {
            es: 'Eso es evaluación. Los ejemplos sirven para medir los modelos y no los cambian.',
            en: 'That is evaluation. The examples are used to measure the models and don’t change them.',
          },
        },
        {
          id: 'from-zero',
          text: {
            es: 'Uno que crea un modelo desde cero, con millones de páginas de todos los temas',
            en: 'One that builds a model from scratch, on millions of pages about every subject',
          },
          correct: false,
          why: {
            es: 'Eso es entrenamiento previo. El ajuste fino viene después y usa muchos menos datos.',
            en: 'That is pre-training. Fine-tuning comes later and uses far less data.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-foundation-model',
      front: {
        es: '¿Qué es un modelo fundacional?',
        en: 'What is a foundation model?',
      },
      back: {
        es: 'Un modelo entrenado con una enorme cantidad de datos variados, que sirve para muchas tareas.',
        en: 'A model trained on an enormous amount of varied data, which can do many tasks.',
      },
    },
    {
      id: 'card-new-task',
      front: {
        es: '¿Cómo se le pide otra tarea a un modelo fundacional?',
        en: 'How do you ask a foundation model for another task?',
      },
      back: {
        es: 'Con otro prompt. Conviene probarlo antes de pensar en entrenar.',
        en: 'With another prompt. Try that before you think about training.',
      },
    },
    {
      id: 'card-fm-or-llm',
      front: {
        es: '¿Todos los modelos fundacionales son LLM?',
        en: 'Are all foundation models LLMs?',
      },
      back: {
        es: 'No. Los LLM son la clase que trabaja con lenguaje. Otros crean imágenes o entregan embeddings.',
        en: 'No. LLMs are the class that works with language. Others create images or return embeddings.',
      },
    },
    {
      id: 'card-transformer',
      front: {
        es: '¿Qué es un transformador?',
        en: 'What is a transformer?',
      },
      back: {
        es: 'El diseño de red neuronal que usan los LLM. Con la atención calcula cuánto importa cada parte del texto para interpretar las demás.',
        en: 'The neural network design LLMs use. With attention, it works out how much each part of the text matters for interpreting the rest.',
      },
    },
    {
      id: 'card-multimodal',
      front: {
        es: '¿Qué quiere decir que un modelo es multimodal?',
        en: 'What does it mean for a model to be multimodal?',
      },
      back: {
        es: 'Que recibe o produce más de un tipo de datos, como texto e imágenes. No siempre crea imágenes.',
        en: 'It takes in or produces more than one type of data, such as text and images. It doesn’t always create images.',
      },
    },
    {
      id: 'card-diffusion',
      front: {
        es: '¿Cómo crea una imagen un modelo de difusión?',
        en: 'How does a diffusion model create an image?',
      },
      back: {
        es: 'Empieza con ruido y lo quita por pasos, guiado por el prompt.',
        en: 'It starts with noise and removes it in steps, guided by the prompt.',
      },
    },
    {
      id: 'card-embedding-model',
      front: {
        es: '¿Qué entrega un modelo de embeddings?',
        en: 'What does an embedding model return?',
      },
      back: {
        es: 'Un vector, que sirve para buscar o recomendar cosas parecidas.',
        en: 'A vector, which helps you search for or recommend similar things.',
      },
    },
    {
      id: 'card-lifecycle',
      front: {
        es: '¿Cuáles son las siete etapas del ciclo de vida de un modelo fundacional?',
        en: 'What are the seven stages of a foundation model’s lifecycle?',
      },
      back: {
        es: 'Selección de datos, selección del modelo, entrenamiento previo, ajuste fino, evaluación, implementación y comentarios.',
        en: 'Data selection, model selection, pre-training, fine-tuning, evaluation, deployment and feedback.',
      },
    },
  ],
}
