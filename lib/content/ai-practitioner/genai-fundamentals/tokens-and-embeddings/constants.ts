import type { Lesson } from '@/lib/content/schema'

export const TOKENS_AND_EMBEDDINGS: Lesson = {
  id: 'tokens-and-embeddings',
  title: {
    es: 'Un modelo convierte el texto en números',
    en: 'A model turns text into numbers',
  },
  summary: {
    es: 'Siga el mensaje de una clienta desde que lo envía hasta que recibe respuesta. Al terminar sabrá qué es un token, cómo se calcula lo que cuesta una solicitud y cómo un programa encuentra textos que dicen lo mismo con otras palabras.',
    en: 'Follow one customer’s message from the moment she sends it until she gets an answer. By the end you’ll know what a token is, how to work out what a request costs, and how software finds texts that say the same thing in different words.',
  },
  minutes: 35,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'explain-tokens',
      text: {
        es: 'Explicar qué es un token y por qué el mismo texto gasta un número distinto de tokens en dos modelos.',
        en: 'Explain what a token is and why the same text uses a different number of tokens on two models.',
      },
      tasks: ['2.1'],
      sections: ['token-is-not-a-word', 'every-model-counts'],
    },
    {
      id: 'estimate-cost',
      text: {
        es: 'Calcular lo que cuesta una solicitud a partir de sus tokens de entrada y de salida.',
        en: 'Work out what a request costs from its input and output tokens.',
      },
      tasks: ['2.1'],
      sections: ['tokens-cost-money'],
    },
    {
      id: 'separate-limits',
      text: {
        es: 'Distinguir la ventana de contexto del máximo de tokens de salida.',
        en: 'Tell the context window apart from the maximum number of output tokens.',
      },
      tasks: ['2.1'],
      sections: ['one-shared-window'],
    },
    {
      id: 'read-similarity',
      text: {
        es: 'Explicar qué es un embedding y qué indica la similitud entre dos textos.',
        en: 'Explain what an embedding is and what the similarity between two texts tells you.',
      },
      tasks: ['2.1'],
      sections: ['meaning-as-direction'],
    },
    {
      id: 'place-embeddings',
      text: {
        es: 'Elegir entre buscar por palabras y buscar por significado, y decir qué hacen los embeddings en RAG.',
        en: 'Choose between searching by words and searching by meaning, and say what embeddings do in RAG.',
      },
      tasks: ['2.1'],
      sections: ['find-then-write'],
    },
  ],
  sections: [
    {
      id: 'one-token-at-a-time',
      title: {
        es: 'El modelo responde un token a la vez',
        en: 'The model answers one token at a time',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Xiomara compró café en una tienda en línea y cambió de idea. Le escribe al asistente de la tienda: «¿Me devuelven mi dinero?». A los pocos segundos lee una respuesta clara, en español.',
            en: 'Xiomara bought coffee from an online shop and changed her mind. She writes to the shop’s assistant: “Can I get my money back?” A few seconds later she is reading a clear answer in English.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Detrás del asistente hay un modelo de lenguaje (language model), y los modelos calculan con números. Por eso un programa, el [[tokenizer|tokenizador]] (tokenizer), corta primero el texto en piezas llamadas [[token|tokens]]. Cada pieza tiene un número, su id, en el vocabulario del modelo, que es la lista de tokens que conoce.[^hugging-face-tokenizers] Después cada token se convierte en un [[vector|vector]], una lista de números que el modelo aprendió durante su entrenamiento.[^transformers-explained]',
            en: 'Behind the assistant is a language model (modelo de lenguaje), and models calculate with numbers. So a program, the [[tokenizer|tokenizer]] (tokenizador), first cuts the text into pieces called [[token|tokens]]. Each piece has a number, its id, in the model’s vocabulary, which is the list of tokens it knows.[^hugging-face-tokenizers] Then each token becomes a [[vector|vector]], a list of numbers the model learned during training.[^transformers-explained]',
          },
        },
        {
          kind: 'figure',
          figure: 'token-journey',
          caption: {
            es: 'El recorrido de otra frase, «La librería abre sus». El modelo predice el token que sigue y lo suma al texto. Los números son inventados.',
            en: 'How another text, “The bookstore opens its”, moves through a model. The model predicts the next token and adds it to the text. The numbers are invented.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con esos vectores, el modelo calcula qué tan probable es cada token como continuación y elige uno.[^bedrock-inference-parameters] Lo agrega al texto y empieza de nuevo, ahora con un token más. La respuesta que lee Xiomara se escribió así, token por token.',
            en: 'From those vectors, the model works out how likely each token is to come next, and picks one.[^bedrock-inference-parameters] It adds that token to the text and starts again, now with one more token. The answer Xiomara reads was written that way, token by token.',
          },
        },
      ],
    },
    {
      id: 'token-is-not-a-word',
      title: {
        es: 'Un token no siempre es una palabra',
        en: 'A token is not always a word',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Dos frases del laboratorio miden casi lo mismo: «La tienda abre mañana» tiene 21 caracteres y «Xiomara compró guayabas», 23. Antes de avanzar, adivine cuál de las dos gasta más tokens. «Español» ya está elegido: avance hasta la última unión y anote el número de tokens. Pase después a «Palabras raras», que se abre también en su última unión, y compare.',
            en: 'Two phrases in the lab are almost the same length: “The store opens tomorrow” has 24 characters and “Xiomara bought guavas” has 21. Before you move anything, guess which one uses more tokens. “English” is already selected: go to the last merge and note the number of tokens. Then switch to “Rare words”, which also opens at its last merge, and compare.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'token-splitter',
            samples: [
              {
                id: 'own-language',
                label: { es: 'Español', en: 'English' },
                text: {
                  es: 'La tienda abre mañana',
                  en: 'The store opens tomorrow',
                },
              },
              {
                id: 'other-language',
                label: { es: 'Inglés', en: 'Spanish' },
                text: {
                  es: 'The store opens tomorrow',
                  en: 'La tienda abre mañana',
                },
                inOtherLanguage: true,
              },
              {
                id: 'order-number',
                label: { es: 'Con un número', en: 'With a number' },
                text: {
                  es: 'Reembolso del pedido 4821',
                  en: 'Refund for order 4821',
                },
              },
              {
                id: 'rare-words',
                label: { es: 'Palabras raras', en: 'Rare words' },
                text: {
                  es: 'Xiomara compró guayabas',
                  en: 'Xiomara bought guavas',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El tokenizador del laboratorio empieza con letras sueltas y en cada paso une el par de piezas que más veces vio juntas. Un artículo de 2016 sobre traducción automática propuso cortar así el texto.[^bpe-subword-units]',
            en: 'The tokenizer in the lab starts from single letters and at each step joins the pair of pieces it has seen together most often. A 2016 paper on machine translation proposed cutting text this way.[^bpe-subword-units]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una palabra común en los textos de los que aprendió el tokenizador, como «tienda», queda en una sola pieza. Una palabra que nunca vio, como «Xiomara» o «guayabas», queda en varias. Por eso la frase de la tienda gasta 4 tokens y la de Xiomara, 12. En un modelo de texto, un token puede ser una palabra, una parte de una palabra, un signo de puntuación como «?» o una frase muy frecuente.[^bedrock-key-terms]',
            en: 'A word that was common in the texts the tokenizer learned from, like “store”, ends up in one piece. A word it never saw, like “Xiomara” or “guavas”, stays in several. That is why the phrase about the store uses 4 tokens and the one about Xiomara uses 10. In a text model, a token can be a word, part of a word, a punctuation mark such as “?” or a very common phrase.[^bedrock-key-terms]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-rare-names',
            type: 'single',
            objective: 'explain-tokens',
            prompt: {
              es: 'Una farmacia envía a un modelo dos mensajes, los dos de 12 palabras y con casi el mismo número de letras. Uno habla de horarios. El otro trae nombres de medicamentos poco comunes. ¿Qué es lo más probable?',
              en: 'A pharmacy sends a model two messages, both 12 words long and with almost the same number of letters. One is about opening hours. The other has the names of uncommon medicines. What is most likely?',
            },
            options: [
              {
                id: 'more-pieces',
                text: {
                  es: 'El de los medicamentos gasta más tokens, porque esos nombres quedan en varias piezas.',
                  en: 'The one with the medicines uses more tokens, because those names stay in several pieces.',
                },
                correct: true,
                why: {
                  es: 'El tokenizador une lo que vio muchas veces. Un nombre raro casi nunca tiene una pieza propia, así que se arma con varias más cortas.',
                  en: 'A tokenizer joins what it has seen many times. A rare name seldom has a piece of its own, so it is built from several shorter ones.',
                },
              },
              {
                id: 'one-per-word',
                text: {
                  es: 'Los dos gastan 12 tokens, porque cada palabra del mensaje ocupa uno.',
                  en: 'Both use 12 tokens, because each word in the message takes one.',
                },
                correct: false,
                why: {
                  es: 'Una palabra común puede caber en un token, y una poco común se divide. Los signos de puntuación también cuentan.',
                  en: 'A common word may fit in one token, while an uncommon one is split. Punctuation marks count too.',
                },
              },
              {
                id: 'skipped-words',
                text: {
                  es: 'El de los medicamentos gasta menos, porque el modelo salta las palabras que no conoce.',
                  en: 'The one with the medicines uses fewer, because the model skips the words it doesn’t know.',
                },
                correct: false,
                why: {
                  es: 'Las palabras nuevas no se saltan. El tokenizador las divide en piezas que el modelo sí tiene en su vocabulario.',
                  en: 'New words are not skipped. The tokenizer splits them into pieces that the model does have in its vocabulary.',
                },
              },
              {
                id: 'by-letters',
                text: {
                  es: 'Los dos gastan casi lo mismo, porque los tokens se reparten por número de letras.',
                  en: 'Both use about the same, because tokens are handed out by number of letters.',
                },
                correct: false,
                why: {
                  es: 'También importa qué tan frecuentes son las palabras. En el laboratorio, dos frases de largo parecido gastaron cantidades de tokens muy distintas.',
                  en: 'How common the words are matters as well. In the lab, two phrases of similar length used very different numbers of tokens.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'every-model-counts',
      title: {
        es: 'Cada modelo cuenta los tokens a su manera',
        en: 'Every model counts in its own way',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Quien crea un modelo decide también cómo corta el texto.[^tokenizer-language-cost] Con textos en inglés, AWS calcula un promedio de 4.7 caracteres por token para Amazon Titan Text Embeddings V2.[^titan-embeddings] Anthropic calcula unos 3.5 para sus modelos Claude más antiguos, es decir, más tokens por el mismo texto. Los más nuevos gastan cerca de un 30% más que esos, según la página de Anthropic consultada el 15 de diciembre de 2026.[^claude-glossary]',
            en: 'Whoever builds a model also decides how it cuts text.[^tokenizer-language-cost] For English text, AWS gives an average of 4.7 characters per token for Amazon Titan Text Embeddings V2.[^titan-embeddings] Anthropic gives about 3.5 for its older Claude models, which means more tokens for the same text. As of December 15, 2026, Anthropic’s page says the newest ones use about 30% more than those.[^claude-glossary]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El idioma también cambia el número de tokens. En 2023, un estudio pasó las mismas 2,000 oraciones, traducidas a 200 idiomas, por varios tokenizadores.[^tokenizer-language-unfairness] En los tres casos de la tabla, el español gastó más tokens que el inglés para decir lo mismo.',
            en: 'The language changes the count too. In 2023, a study ran the same 2,000 sentences, translated into 200 languages, through several tokenizers.[^tokenizer-language-unfairness] In the three cases in the table, Spanish used more tokens than English to say the same thing.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Tokens en español por cada 100 tokens en inglés, en 2023',
            en: 'Spanish tokens for every 100 English tokens, in 2023',
          },
          columns: [
            { es: 'Tokenizador de', en: 'Tokenizer used by' },
            { es: 'Tokens en español', en: 'Spanish tokens' },
          ],
          rows: [
            [
              { es: 'ChatGPT y GPT-4', en: 'ChatGPT and GPT-4' },
              { es: '155', en: '155' },
            ],
            [
              { es: 'GPT-2 y RoBERTa', en: 'GPT-2 and RoBERTa' },
              { es: '199', en: '199' },
            ],
            [
              { es: 'FlanT5', en: 'FlanT5' },
              { es: '223', en: '223' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'No hace falta recordar los nombres de la tabla. Sus cifras son de los tokenizadores de ese estudio y no valen para Claude, Amazon Nova ni Amazon Titan. En el laboratorio, en cambio, «La tienda abre mañana» y su versión en inglés empatan en 4 tokens, porque ese tokenizador aprendió de frases parecidas en los dos idiomas.',
            en: 'You don’t need to remember the names in the table. Its figures are for the tokenizers in that study and don’t hold for Claude, Amazon Nova or Amazon Titan. In the lab, by contrast, “The store opens tomorrow” and its Spanish version tie at 4 tokens, because that tokenizer learned from similar sentences in both languages.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para saber cuántos tokens gasta su texto, cuéntelos con el modelo que va a usar. Amazon Bedrock es el servicio de AWS que da acceso a modelos de varias empresas.[^what-is-bedrock] Su operación `CountTokens` cuenta gratis los tokens de entrada (input tokens), los del texto que una aplicación va a enviar, y da el mismo número de tokens que le cobrarían. Algunos modelos no la admiten.[^bedrock-count-tokens]',
            en: 'To know how many tokens your text uses, count them with the model you are going to use. Amazon Bedrock is the AWS service that gives access to models from several companies.[^what-is-bedrock] Its free `CountTokens` operation counts input tokens (tokens de entrada), the ones in the text an application is about to send, and gives the same number you would be billed for. Some models don’t support it.[^bedrock-count-tokens]',
          },
        },
      ],
    },
    {
      id: 'tokens-cost-money',
      title: {
        es: 'Se paga lo que entra y lo que sale',
        en: 'You pay for what goes in and what comes out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Junto con la pregunta de Xiomara, el asistente envía las instrucciones de la tienda y un artículo de ayuda sobre reembolsos. Todo lo que recibe el modelo es el [[prompt|prompt]], y sus tokens se cobran como entrada. La respuesta se cobra como salida (output). Cada envío al modelo, junto con su respuesta, es una solicitud (request).',
            en: 'Along with Xiomara’s question, the assistant sends the shop’s instructions and a help article about refunds. Everything the model receives is the [[prompt|prompt]], and its tokens are billed as input. The answer is billed as output (salida). Each prompt sent to the model, together with its answer, is one request.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En Amazon Bedrock, muchos modelos de texto tienen un precio por millón de tokens de entrada y otro por millón de tokens de salida. El de salida suele ser más alto.[^bedrock-pricing] Los precios de esta tabla son inventados, para practicar la cuenta. Multiplique los tokens por el precio y divida entre un millón: 1,200 × 2 ÷ 1,000,000 = 0.0024 dólares.',
            en: 'In Amazon Bedrock, many text models have one price per million input tokens and another per million output tokens. The output price is often higher.[^bedrock-pricing] The prices in this table are invented, so you can practice the arithmetic. Multiply the tokens by the price and divide by a million: 1,200 × 2 ÷ 1,000,000 = $0.0024.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Lo que cuesta responderle a Xiomara',
            en: 'What it costs to answer Xiomara',
          },
          columns: [
            { es: 'Qué se cobra', en: 'What is billed' },
            { es: 'Costo', en: 'Cost' },
          ],
          rows: [
            [
              {
                es: 'Entrada: 1,200 tokens a 2 dólares por millón',
                en: 'Input: 1,200 tokens at $2 per million',
              },
              { es: '0.0024 dólares', en: '$0.0024' },
            ],
            [
              {
                es: 'Salida: 150 tokens a 8 dólares por millón',
                en: 'Output: 150 tokens at $8 per million',
              },
              { es: '0.0012 dólares', en: '$0.0012' },
            ],
            [
              { es: 'Total', en: 'Total' },
              { es: '0.0036 dólares', en: '$0.0036' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Con 10,000 solicitudes iguales, la tienda paga 36 dólares. Un token de salida cuesta cuatro veces lo que uno de entrada, pero hay ocho veces más tokens de entrada. Por eso la entrada se lleva dos tercios del total. Si la tienda acorta sus instrucciones, baja el costo de todas las solicitudes.',
            en: 'For 10,000 requests like this one, the shop pays $36. An output token costs four times as much as an input token, but there are eight times as many input tokens. That is why input makes up two thirds of the total. If the shop shortens its instructions, every request costs less.',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'Más tokens cuestan más y tardan más',
            en: 'More tokens cost more and take longer',
          },
          body: {
            es: 'La guía del examen pide describir cómo el cobro por tokens afecta el costo y el rendimiento.[^aif-c01-domain-2] Un prompt más largo suele retrasar la primera palabra de la respuesta, y el largo de la respuesta influye en la espera total.[^bedrock-latency-guide]',
            en: 'The exam guide asks you to describe how token-based pricing affects cost and performance.[^aif-c01-domain-2] A longer prompt usually delays the first word of the answer, and the length of the answer affects the total wait.[^bedrock-latency-guide]',
          },
        },
      ],
    },
    {
      id: 'one-shared-window',
      title: {
        es: 'El prompt y la respuesta comparten una ventana',
        en: 'The prompt and the answer share one window',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Un modelo solo puede tener a la vista cierto número de tokens a la vez. Ese límite es su [[context-window|ventana de contexto]] (context window).[^generative-ai-models] En la conversación de Xiomara, ahí tienen que caber las instrucciones de la tienda, el artículo de ayuda, los mensajes anteriores, la pregunta y la respuesta que el modelo está escribiendo.[^context-window-overflow]',
            en: 'A model can only keep so many tokens in view at one time. That limit is its [[context-window|context window]] (ventana de contexto).[^generative-ai-models] In Xiomara’s conversation, it has to hold the shop’s instructions, the help article, the earlier messages, her question and the answer the model is writing.[^context-window-overflow]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Si todo eso no cabe, lo que ocurre depende del modelo y de la aplicación. El servicio puede responder con un error porque el prompt es demasiado largo, o se puede perder lo más antiguo de la conversación.[^context-window-overflow] También puede pasar que la respuesta se detenga al llenarse la ventana.[^bedrock-claude-messages]',
            en: 'If all of that doesn’t fit, what happens depends on the model and the application. The service may return an error because the prompt is too long, or the oldest part of the conversation can be lost.[^context-window-overflow] The answer can also stop when the window fills up.[^bedrock-claude-messages]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La respuesta suele tener además su propio límite. Amazon Nova Micro, por ejemplo, tiene una ventana de 128K tokens (K quiere decir mil) y escribe como máximo 10K por respuesta, según la página del modelo, consultada el 15 de diciembre de 2026.[^nova-micro-card]',
            en: 'The answer usually has a limit of its own as well. Amazon Nova Micro, for example, has a window of 128K tokens (K means thousand) and writes at most 10K per answer, according to its AWS page as of December 15, 2026.[^nova-micro-card]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Subir el máximo de salida no alarga la respuesta',
            en: 'Raising the output maximum doesn’t make the answer longer',
          },
          body: {
            es: 'En cada solicitud se puede fijar un máximo de tokens de salida.[^bedrock-inference-configuration] El modelo puede terminar antes. Si llega al máximo, deja de escribir aunque la frase esté a medias.[^bedrock-claude-messages] Cuando quiera una respuesta más larga o más corta, pídala en el prompt.',
            en: 'Each request can set a maximum number of output tokens.[^bedrock-inference-configuration] The model may finish earlier. If it reaches the maximum, it stops writing even in the middle of a sentence.[^bedrock-claude-messages] When you want a longer or shorter answer, ask for it in the prompt.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-cut-answer',
            type: 'single',
            objective: 'separate-limits',
            prompt: {
              es: 'El asistente de una agencia de viajes escribe itinerarios que se cortan a media frase. El prompt es corto y la ventana de contexto está casi vacía. ¿Qué conviene revisar primero?',
              en: 'A travel agency’s assistant writes itineraries that stop in the middle of a sentence. The prompt is short and the context window is almost empty. What should the agency check first?',
            },
            options: [
              {
                id: 'output-maximum',
                text: {
                  es: 'El máximo de tokens de salida, que puede ser bajo para un itinerario.',
                  en: 'The maximum number of output tokens, which may be low for an itinerary.',
                },
                correct: true,
                why: {
                  es: 'Al llegar a ese máximo, el modelo deja de escribir. Subirlo le da espacio para terminar la frase y el itinerario.',
                  en: 'When the model reaches that maximum, it stops writing. Raising it gives the model room to finish the sentence and the itinerary.',
                },
              },
              {
                id: 'bigger-window',
                text: {
                  es: 'La ventana de contexto, que debe ser más grande para textos largos.',
                  en: 'The context window, which must be bigger for long texts.',
                },
                correct: false,
                why: {
                  es: 'La ventana está casi vacía, así que sobra espacio. Una más grande no cambia el máximo de salida que fijó la agencia.',
                  en: 'The window is almost empty, so there is room to spare. A bigger one doesn’t change the output maximum the agency set.',
                },
              },
              {
                id: 'output-price',
                text: {
                  es: 'El precio por token de salida, que detiene al modelo al llegar a cierto gasto.',
                  en: 'The price per output token, which stops the model at a certain spend.',
                },
                correct: false,
                why: {
                  es: 'El precio dice cuánto se paga por cada token. No le pone fin a una respuesta.',
                  en: 'The price says how much each token costs. It doesn’t cut an answer off.',
                },
              },
              {
                id: 'short-prompt',
                text: {
                  es: 'El largo del prompt, porque uno corto produce respuestas cortas.',
                  en: 'The length of the prompt, because a short one produces short answers.',
                },
                correct: false,
                why: {
                  es: 'Un prompt de una línea puede pedir un texto muy largo. Además, estas respuestas no son cortas: quedan incompletas.',
                  en: 'A one-line prompt can ask for a very long text. And these answers are not short: they are unfinished.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'meaning-as-direction',
      title: {
        es: 'Un embedding convierte el significado en una dirección',
        en: 'An embedding turns meaning into a direction',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'La tienda tiene un artículo de ayuda titulado «Pedir un reembolso». Xiomara escribió «¿Me devuelven mi dinero?». Los dos textos hablan de lo mismo y no comparten ni una palabra, pero el asistente tiene que encontrar ese artículo.',
            en: 'The shop has a help article called “Request a refund”. Xiomara wrote “Can I get my money back?” The two texts are about the same thing and don’t share a single word, yet the assistant has to find that article.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Un texto entero también se puede convertir en un vector. Cuando un vector tiene solo dos números, se puede dibujar como una flecha: uno dice cuánto avanza hacia los lados y el otro, cuánto sube o baja. Juntos dan su dirección y su largo.',
            en: 'A whole text can be turned into a vector too. When a vector has only two numbers, you can draw it as an arrow: one says how far it goes sideways and the other how far it goes up or down. Together they give its direction and length.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la pregunta y los artículos son flechas. Dos textos quedan cerca cuando sus flechas apuntan casi hacia el mismo lado, aunque una sea más larga que la otra, y entonces su similitud se acerca a 1. La pregunta de Xiomara ya está elegida: mire qué artículos quedan más cerca. Cambie después a «Por palabras» y compare los resultados. Elija luego «¿Cuándo llega mi café?» y compare otra vez las dos búsquedas.',
            en: 'In the lab, the question and the articles are arrows. Two texts are near each other when their arrows point almost the same way, even if one is longer than the other, and then their similarity is close to 1. Xiomara’s question is already selected: see which articles are nearest. Then switch to “By words” and compare the results. After that, choose “When will my coffee arrive?” and compare the two searches again.',
          },
        },
        { kind: 'lab', lab: { id: 'embedding-map', neighbors: 3 } },
        {
          kind: 'text',
          body: {
            es: 'Un [[embedding|embedding]] (incrustación) es un vector hecho para comparar significados.[^bedrock-key-terms] Dos textos que dicen algo parecido apuntan en direcciones parecidas, aunque usen otras palabras. El modelo de la primera sección usa un vector por token, y un modelo de embeddings (embedding model) da uno solo por todo el texto. En el laboratorio ese vector tiene 2 números, y el de Amazon Titan Text Embeddings V2 tiene 1,024 si usted no pide menos.[^titan-embeddings]',
            en: 'An [[embedding|embedding]] (incrustación) is a vector made for comparing meanings.[^bedrock-key-terms] Two texts that say something similar point in similar directions, even when they use different words. The model in the first section uses one vector per token, while an embedding model (modelo de embeddings) gives a single one for the whole text. In the lab that vector has 2 numbers, and the one from Amazon Titan Text Embeddings V2 has 1,024 unless you ask for fewer.[^titan-embeddings]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Una forma común de medir ese parecido es la [[cosine-similarity|similitud coseno]] (cosine similarity), un número de −1 a 1 que depende del ángulo entre los dos vectores y no de su largo.[^opensearch-vector-basics][^titan-embeddings-service-card] Cerca de 1, los textos dicen casi lo mismo. Cerca de 0, hablan de cosas distintas. En inglés, Titan V2 dio 0.90 a dos frases casi iguales sobre alguien que está muy cansado y necesita dormir, y 0.08 a dos frases sin relación: una habla de un gato en una alfombra y la otra dice que mañana lloverá.[^titan-embeddings-service-card]',
            en: 'A common way to measure that similarity is [[cosine-similarity|cosine similarity]] (similitud coseno), a number from −1 to 1 that depends on the angle between the two vectors and not on their length.[^opensearch-vector-basics][^titan-embeddings-service-card] Near 1, the texts say almost the same thing. Near 0, they are about different things. In English, Titan V2 gave 0.90 to two almost identical sentences about someone who is very tired and needs to sleep, and 0.08 to two unrelated ones: one is about a cat on a mat and the other says it will rain tomorrow.[^titan-embeddings-service-card]',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Parecido no quiere decir correcto',
            en: 'Similar doesn’t mean correct',
          },
          body: {
            es: 'La similitud no revisa si un artículo está vigente ni si es cierto. Además, un embedding resume el texto y pierde detalles, así que a veces acerca ideas que no tienen relación.[^titan-embeddings-service-card]',
            en: 'Similarity doesn’t check whether an article is up to date or true. An embedding also condenses the text and loses detail, so it sometimes places unrelated ideas close together.[^titan-embeddings-service-card]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-similarity',
            type: 'single',
            objective: 'read-similarity',
            prompt: {
              es: 'Un sitio de recetas compara la búsqueda «algo rápido para cenar» con la receta «Huevos revueltos en diez minutos». La similitud coseno es 0.91 (valor inventado). ¿Qué indica ese número?',
              en: 'A recipe site compares the search “something quick for dinner” with the recipe “Scrambled eggs in ten minutes”. The cosine similarity is 0.91 (an invented value). What does that number tell you?',
            },
            options: [
              {
                id: 'close-meaning',
                text: {
                  es: 'Los dos textos tienen un significado muy parecido.',
                  en: 'The two texts have a very similar meaning.',
                },
                correct: true,
                why: {
                  es: 'Sus vectores apuntan casi en la misma dirección, aunque los textos no comparten ninguna palabra.',
                  en: 'Their vectors point in almost the same direction, even though the texts share no words.',
                },
              },
              {
                id: 'shared-words',
                text: {
                  es: 'Los dos textos usan casi las mismas palabras.',
                  en: 'The two texts use almost the same words.',
                },
                correct: false,
                why: {
                  es: 'Aquí no coincide ninguna palabra. Contar coincidencias es lo que hace una búsqueda por palabras.',
                  en: 'No word matches here. Counting matches is what a search by words does.',
                },
              },
              {
                id: 'probability',
                text: {
                  es: 'La receta le gustará al 91% de las personas.',
                  en: 'The recipe will please 91% of people.',
                },
                correct: false,
                why: {
                  es: 'La similitud sale del ángulo entre dos vectores y va de −1 a 1. No es un porcentaje ni predice gustos.',
                  en: 'Similarity comes from the angle between two vectors and runs from −1 to 1. It is not a percentage and doesn’t predict taste.',
                },
              },
              {
                id: 'accurate-recipe',
                text: {
                  es: 'El 91% de lo que dice la receta es correcto.',
                  en: 'What the recipe says is 91% correct.',
                },
                correct: false,
                why: {
                  es: 'Una receta con errores puede quedar igual de cerca. La similitud compara significados y no comprueba datos.',
                  en: 'A recipe full of mistakes can land just as close. Similarity compares meanings and doesn’t check facts.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'find-then-write',
      title: {
        es: 'Un modelo encuentra el texto y otro escribe la respuesta',
        en: 'One model finds the text and another writes the answer',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Buscar por significado se llama [[semantic-search|búsqueda semántica]] (semantic search). El sistema convierte la pregunta en un vector y devuelve los textos con los vectores más cercanos.[^opensearch-semantic-search] La búsqueda por palabras clave (keyword search) mira qué textos contienen las palabras de la pregunta.[^opensearch-keyword-search] Un sistema puede usar las dos a la vez, y así cada una cubre lo que a la otra le cuesta.[^bedrock-hybrid-search]',
            en: 'Searching by meaning is called [[semantic-search|semantic search]] (búsqueda semántica). The system turns the question into a vector and returns the texts whose vectors are nearest.[^opensearch-semantic-search] Keyword search (búsqueda por palabras clave) looks at which texts contain the words in the question.[^opensearch-keyword-search] A system can use both at once, so that each one covers what the other struggles with.[^bedrock-hybrid-search]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Para qué sirve cada búsqueda',
            en: 'What each search is good for',
          },
          columns: [
            { es: 'Búsqueda', en: 'Search' },
            { es: 'Le va bien con', en: 'Does well with' },
            { es: 'Le cuesta cuando', en: 'Struggles when' },
          ],
          rows: [
            [
              { es: 'Por palabras clave', en: 'By keywords' },
              {
                es: 'Un número de pedido, un código o un nombre exacto',
                en: 'An order number, a code or an exact name',
              },
              {
                es: 'La pregunta dice «dinero» y el artículo dice «reembolso»',
                en: 'The question says “money” and the article says “refund”',
              },
            ],
            [
              { es: 'Por significado', en: 'By meaning' },
              {
                es: 'Una pregunta hecha con otras palabras',
                en: 'A question asked in different words',
              },
              {
                es: 'Lo que importa es que coincida un código exacto',
                en: 'You need to match an exact code',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El asistente junta las dos mitades de esta lección con un método llamado [[rag|RAG]], generación aumentada por recuperación (retrieval augmented generation). Estos son los pasos que llevan a la respuesta que recibe Xiomara:',
            en: 'The assistant joins the two halves of this lesson with a method called [[rag|RAG]], retrieval augmented generation (generación aumentada por recuperación). These are the steps that lead to Xiomara’s answer:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Antes de atender a nadie, la tienda divide sus artículos en fragmentos. Ese paso es la [[chunking|fragmentación]] (chunking).[^bedrock-chunking]',
              en: 'Before it helps anyone, the shop splits its articles into chunks. That step is [[chunking|chunking]] (fragmentación).[^bedrock-chunking]',
            },
            {
              es: 'Un modelo de embeddings convierte cada fragmento en un vector. La tienda guarda esos vectores en un [[vector-store|almacén de vectores]] (vector store).[^bedrock-knowledge-base-data]',
              en: 'An embedding model turns each chunk into a vector. The shop keeps those vectors in a [[vector-store|vector store]] (almacén de vectores).[^bedrock-knowledge-base-data]',
            },
            {
              es: 'Xiomara pregunta. El mismo modelo de embeddings convierte su pregunta en un vector.[^s3-vectors-query]',
              en: 'Xiomara asks. The same embedding model turns her question into a vector.[^s3-vectors-query]',
            },
            {
              es: 'El almacén de vectores devuelve los fragmentos más cercanos, entre ellos uno de «Pedir un reembolso».',
              en: 'The vector store returns the nearest chunks, one of them from “Request a refund”.',
            },
            {
              es: 'El asistente agrega esos fragmentos al prompt, y el modelo de lenguaje escribe la respuesta.[^bedrock-knowledge-base-runtime]',
              en: 'The assistant adds those chunks to the prompt, and the language model writes the answer.[^bedrock-knowledge-base-runtime]',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Los fragmentos del último paso ocupan espacio en la ventana de contexto y se pagan como tokens de entrada. Por eso la tienda envía unos pocos en lugar de todo su centro de ayuda.',
            en: 'The chunks in the last step take up space in the context window and are billed as input tokens. That is why the shop sends a few of them instead of its whole help center.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La pregunta y los documentos pasan por el mismo modelo de embeddings, porque los vectores de dos modelos distintos no siempre se pueden comparar.[^relative-representations] Si la tienda cambia de modelo, tiene que convertir otra vez todos sus textos.[^nova-embeddings-guide]',
            en: 'The question and the documents go through the same embedding model, because the vectors of two different models can’t always be compared.[^relative-representations] If the shop changes models, it has to convert all its texts again.[^nova-embeddings-guide]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español dice «incrustación» y «petición»',
            en: 'The Spanish exam guide says “incrustación” and “petición”',
          },
          body: {
            es: 'Si presenta el examen en español, puede encontrar «incrustación» o «incorporación» en lugar de embedding y «petición» en lugar de prompt. Así aparecen en la guía del examen, que usa tanto «token» como «ficha».[^aif-c01-domain-2-es][^aif-c01-domain-3-es]',
            en: 'If you take the exam in Spanish, you may find “incrustación” or “incorporación” instead of embedding, and “petición” instead of prompt. That is how the Spanish guide writes them, and it uses both “token” and “ficha”.[^aif-c01-domain-2-es][^aif-c01-domain-3-es]',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Un token es una pieza de texto: una palabra, una parte de una palabra o un signo de puntuación.',
      en: 'A token is a piece of text: a word, part of a word or a punctuation mark.',
    },
    {
      es: 'El número de tokens cambia con el modelo y con el idioma. Cuente los tokens con el modelo que va a usar.',
      en: 'The token count changes with the model and the language. Count the tokens with the model you are going to use.',
    },
    {
      es: 'Se pagan los tokens de entrada y los de salida, cada uno a su precio. Más tokens también pueden alargar la espera.',
      en: 'You pay for input tokens and output tokens, each at its own price. More tokens can also mean a longer wait.',
    },
    {
      es: 'El prompt y la respuesta comparten la ventana de contexto. El máximo de salida es otro límite, y el modelo puede terminar antes de alcanzarlo.',
      en: 'The prompt and the answer share the context window. The output maximum is a separate limit, and the model may finish before it gets there.',
    },
    {
      es: 'Un embedding es un vector hecho para comparar significados. Dos textos que dicen algo parecido apuntan en direcciones parecidas.',
      en: 'An embedding is a vector made for comparing meanings. Two texts that say something similar point in similar directions.',
    },
    {
      es: 'En RAG, un modelo de embeddings ayuda a encontrar los fragmentos y un modelo de lenguaje escribe la respuesta. La pregunta y los documentos pasan por el mismo modelo de embeddings.',
      en: 'In RAG, an embedding model helps find the chunks and a language model writes the answer. The question and the documents go through the same embedding model.',
    },
  ],
  terms: [
    {
      id: 'token',
      term: { es: 'token', en: 'token' },
      definition: {
        es: 'Pieza de texto que un modelo lee o escribe como una unidad. Puede ser una palabra, una parte de una palabra o un signo de puntuación.',
        en: 'A piece of text that a model reads or writes as one unit. It can be a word, part of a word or a punctuation mark.',
      },
    },
    {
      id: 'tokenizer',
      term: { es: 'tokenizador', en: 'tokenizer' },
      definition: {
        es: 'Programa que corta el texto en tokens y le da a cada uno su número. Dos modelos pueden usar tokenizadores distintos.',
        en: 'The program that cuts text into tokens and gives each one its number. Two models may use different tokenizers.',
      },
    },
    {
      id: 'vector',
      term: { es: 'vector', en: 'vector' },
      definition: {
        es: 'Lista ordenada de números. Se puede dibujar como una flecha, con una dirección y un largo.',
        en: 'An ordered list of numbers. You can draw it as an arrow, with a direction and a length.',
      },
    },
    {
      id: 'prompt',
      term: { es: 'prompt', en: 'prompt' },
      definition: {
        es: 'Todo el texto que recibe el modelo en una solicitud: las instrucciones, los datos y la pregunta.',
        en: 'All the text a model receives in one request: the instructions, the data and the question.',
      },
    },
    {
      id: 'context-window',
      term: { es: 'ventana de contexto', en: 'context window' },
      definition: {
        es: 'Cantidad máxima de tokens que un modelo puede tener en cuenta a la vez. La comparten el prompt y la respuesta.',
        en: 'The most tokens a model can take into account at one time. The prompt and the answer share it.',
      },
    },
    {
      id: 'embedding',
      term: { es: 'embedding', en: 'embedding' },
      definition: {
        es: 'Vector que un modelo calcula para un texto, una imagen u otro dato, hecho para comparar significados.',
        en: 'A vector that a model works out for a text, an image or other data, made for comparing meanings.',
      },
    },
    {
      id: 'cosine-similarity',
      term: { es: 'similitud coseno', en: 'cosine similarity' },
      definition: {
        es: 'Número de −1 a 1 que compara la dirección de dos vectores. Cerca de 1, los textos dicen casi lo mismo.',
        en: 'A number from −1 to 1 that compares the direction of two vectors. Near 1, the texts say almost the same thing.',
      },
    },
    {
      id: 'semantic-search',
      term: { es: 'búsqueda semántica', en: 'semantic search' },
      definition: {
        es: 'Búsqueda que compara el significado de la pregunta con el de cada texto, por medio de sus embeddings.',
        en: 'A search that compares the meaning of the question with the meaning of each text, through their embeddings.',
      },
    },
    {
      id: 'rag',
      term: {
        es: 'generación aumentada por recuperación (RAG)',
        en: 'retrieval augmented generation (RAG)',
      },
      definition: {
        es: 'Método que busca primero los fragmentos útiles en sus documentos y los agrega al prompt, para que el modelo responda con ellos.',
        en: 'A method that first finds the useful chunks in your documents and adds them to the prompt, so the model can answer from them.',
      },
    },
    {
      id: 'chunking',
      term: { es: 'fragmentación', en: 'chunking' },
      definition: {
        es: 'Dividir un documento en partes más cortas antes de convertirlas en embeddings. Cada parte es un fragmento (chunk).',
        en: 'Splitting a document into shorter parts before turning them into embeddings. Each part is a chunk (fragmento).',
      },
    },
    {
      id: 'vector-store',
      term: { es: 'almacén de vectores', en: 'vector store' },
      definition: {
        es: 'Servicio que guarda vectores y devuelve los más cercanos al de una pregunta.',
        en: 'A service that keeps vectors and returns the ones nearest to the vector of a question.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-exact-count',
      type: 'single',
      objective: 'explain-tokens',
      prompt: {
        es: 'Lucía va a enviar un contrato de 1,000 palabras a un modelo que su empresa nunca ha usado. ¿Cómo averigua el número exacto de tokens?',
        en: 'Lucía is about to send a 1,000-word contract to a model her company has never used. How does she find the exact number of tokens?',
      },
      hint: {
        es: 'Piense en quién decide dónde se corta el texto.',
        en: 'Think about who decides where the text is cut.',
      },
      options: [
        {
          id: 'count-with-model',
          text: {
            es: 'Pasa el contrato por el tokenizador de ese modelo.',
            en: 'She runs the contract through that model’s tokenizer.',
          },
          correct: true,
          why: {
            es: 'El número depende de cómo corta el texto cada modelo. En Amazon Bedrock, Lucía puede obtenerlo con la operación `CountTokens`, si el modelo la admite.[^bedrock-count-tokens]',
            en: 'The count depends on how each model cuts the text. In Amazon Bedrock, Lucía can get it with the `CountTokens` operation, if the model supports it.[^bedrock-count-tokens]',
          },
        },
        {
          id: 'count-words',
          text: {
            es: 'Usa 1,000, porque cada palabra del contrato es un token.',
            en: 'She uses 1,000, because each word in the contract is a token.',
          },
          correct: false,
          why: {
            es: 'Un contrato trae signos, cifras y palabras poco comunes que se dividen en piezas. El resultado casi nunca es igual al número de palabras.',
            en: 'A contract has punctuation, figures and uncommon words that split into pieces. The result almost never equals the number of words.',
          },
        },
        {
          id: 'divide-by-average',
          text: {
            es: 'Divide los caracteres entre 4.7, el promedio de los modelos.',
            en: 'She divides the characters by 4.7, the average across models.',
          },
          correct: false,
          why: {
            es: 'Ese promedio es de un solo modelo, Amazon Titan Text Embeddings V2, con textos en inglés.[^titan-embeddings] Para otro modelo da apenas una idea.',
            en: 'That average belongs to one model, Amazon Titan Text Embeddings V2, with English text.[^titan-embeddings] For another model it is only a rough idea.',
          },
        },
        {
          id: 'reuse-count',
          text: {
            es: 'Usa el número de tokens que otro modelo dio para el mismo contrato.',
            en: 'She uses the count another model gave for the same contract.',
          },
          correct: false,
          why: {
            es: 'El texto es el mismo, pero el otro modelo lo corta en otros puntos. Ese número solo vale para el modelo que lo dio.',
            en: 'The text is the same, but the other model cuts it in other places. Its count only holds for that model.',
          },
        },
      ],
    },
    {
      id: 'practice-input-or-output',
      type: 'single',
      objective: 'estimate-cost',
      prompt: {
        es: 'Una empresa resume informes. Cada solicitud lleva 10,000 tokens de entrada y devuelve 500 de salida. El modelo cobra 1 dólar por millón de tokens de entrada y 5 dólares por millón de salida (precios inventados). ¿Qué parte cuesta más?',
        en: 'A company summarizes reports. Each request sends 10,000 input tokens and gets 500 output tokens back. The model charges $1 per million input tokens and $5 per million output tokens (invented prices). Which part costs more?',
      },
      hint: {
        es: 'Multiplique los tokens de cada parte por su precio y compare los dos resultados.',
        en: 'Multiply the tokens in each part by their price, then compare the two results.',
      },
      options: [
        {
          id: 'input',
          text: {
            es: 'La entrada, porque aquí pesa más la cantidad.',
            en: 'The input, because here quantity outweighs price.',
          },
          correct: true,
          why: {
            es: '10,000 × 1 ÷ 1,000,000 = 0.01 dólares de entrada. 500 × 5 ÷ 1,000,000 = 0.0025 de salida. La entrada cuesta cuatro veces lo que la salida.',
            en: '10,000 × 1 ÷ 1,000,000 = $0.01 for input. 500 × 5 ÷ 1,000,000 = $0.0025 for output. Input costs four times as much as output.',
          },
        },
        {
          id: 'output',
          text: {
            es: 'La salida, porque su precio por token es más alto.',
            en: 'The output, because its price per token is higher.',
          },
          correct: false,
          why: {
            es: 'El precio es cinco veces mayor, pero hay veinte veces menos tokens. Hacen falta los dos datos para comparar.',
            en: 'The price is five times higher, but there are twenty times fewer tokens. You need both numbers to compare.',
          },
        },
        {
          id: 'same-cost',
          text: {
            es: 'Cuestan lo mismo, porque se cobra por solicitud.',
            en: 'They cost the same, because billing is per request.',
          },
          correct: false,
          why: {
            es: 'Este modelo cobra por token. Un informe del doble de largo duplica la parte de la entrada.',
            en: 'This model bills by the token. A report twice as long doubles the input part.',
          },
        },
        {
          id: 'only-output',
          text: {
            es: 'La salida, porque leer el informe no se cobra.',
            en: 'The output, because reading the report is free.',
          },
          correct: false,
          why: {
            es: 'El informe es parte del prompt, y todos los tokens del prompt se cobran como entrada.',
            en: 'The report is part of the prompt, and every token in the prompt is billed as input.',
          },
        },
      ],
    },
    {
      id: 'practice-room-left',
      type: 'single',
      objective: 'separate-limits',
      prompt: {
        es: 'Un modelo tiene una ventana de contexto de 8,000 tokens. Una notaría le envía 500 de instrucciones, un contrato de 7,000 y una pregunta de 100. ¿Cuánto espacio queda para la respuesta?',
        en: 'A model has a context window of 8,000 tokens. A law office sends it 500 tokens of instructions, a 7,000-token contract and a 100-token question. How much room is left for the answer?',
      },
      hint: {
        es: 'Sume todo lo que ya ocupa la ventana.',
        en: 'Add up everything that is already in the window.',
      },
      options: [
        {
          id: 'left-400',
          text: { es: '400 tokens', en: '400 tokens' },
          correct: true,
          why: {
            es: '500 + 7,000 + 100 = 7,600, y quedan 400. El máximo de salida puede dejar todavía menos.',
            en: '500 + 7,000 + 100 = 7,600, which leaves 400. The output maximum may allow even less.',
          },
        },
        {
          id: 'left-900',
          text: { es: '900 tokens', en: '900 tokens' },
          correct: false,
          why: {
            es: 'Esa cuenta olvida las instrucciones. Van en cada solicitud y también ocupan espacio en la ventana.',
            en: 'That calculation leaves out the instructions. They go with every request and take up space in the window too.',
          },
        },
        {
          id: 'left-7900',
          text: { es: '7,900 tokens', en: '7,900 tokens' },
          correct: false,
          why: {
            es: 'Esa cuenta resta solo la pregunta. El contrato y las instrucciones están en la misma ventana.',
            en: 'That calculation subtracts only the question. The contract and the instructions are in the same window.',
          },
        },
        {
          id: 'left-8000',
          text: { es: '8,000 tokens', en: '8,000 tokens' },
          correct: false,
          why: {
            es: 'La respuesta no tiene una ventana aparte. Se escribe en el espacio que deja el prompt.',
            en: 'The answer doesn’t get a window of its own. It is written in the space the prompt leaves.',
          },
        },
      ],
    },
    {
      id: 'practice-nearest-pair',
      type: 'single',
      objective: 'read-similarity',
      prompt: {
        es: 'Una clínica veterinaria convierte tres mensajes en embeddings: «Mi perro no quiere comer», «La mascota perdió el apetito» y «¿Dónde puedo comer con mi perro?». ¿Qué dos mensajes deberían quedar más cerca uno del otro?',
        en: 'A vet’s office turns three messages into embeddings: “My dog won’t eat”, “The pet has lost its appetite” and “Where can I eat with my dog?” Which pair should end up closest together?',
      },
      hint: {
        es: 'Pregúntese qué mensajes merecen la misma respuesta de la clínica.',
        en: 'Ask yourself which messages deserve the same reply from the office.',
      },
      options: [
        {
          id: 'same-problem',
          text: {
            es: '«Mi perro no quiere comer» y «La mascota perdió el apetito»',
            en: '“My dog won’t eat” and “The pet has lost its appetite”',
          },
          correct: true,
          why: {
            es: 'Cuentan el mismo problema sin compartir ninguna palabra. Un embedding compara ese significado.',
            en: 'They describe the same problem without sharing a word. An embedding compares that meaning.',
          },
        },
        {
          id: 'same-words',
          text: {
            es: '«Mi perro no quiere comer» y «¿Dónde puedo comer con mi perro?»',
            en: '“My dog won’t eat” and “Where can I eat with my dog?”',
          },
          correct: false,
          why: {
            es: 'Comparten «perro» y «comer», pero una persona pide ayuda y la otra busca un restaurante. Es el error típico de una búsqueda por palabras.',
            en: 'They share “dog” and “eat”, but one person needs help and the other wants a restaurant. It is the typical mistake of a search by words.',
          },
        },
        {
          id: 'same-topic',
          text: {
            es: '«La mascota perdió el apetito» y «¿Dónde puedo comer con mi perro?»',
            en: '“The pet has lost its appetite” and “Where can I eat with my dog?”',
          },
          correct: false,
          why: {
            es: 'Las dos mencionan animales y comida. Aun así, una describe un síntoma y la otra pide un lugar.',
            en: 'Both mention animals and food. Even so, one describes a symptom and the other asks for a place.',
          },
        },
        {
          id: 'all-equal',
          text: {
            es: 'Ninguno, porque los tres quedan a la misma distancia',
            en: 'None, because all three are the same distance apart',
          },
          correct: false,
          why: {
            es: 'Eso pasaría si el embedding no distinguiera significados. Aquí dos mensajes dicen casi lo mismo y el tercero no.',
            en: 'That would happen if the embedding couldn’t tell meanings apart. Here two messages say almost the same thing and the third doesn’t.',
          },
        },
      ],
    },
    {
      id: 'practice-keyword-or-meaning',
      type: 'multiple',
      objective: 'place-embeddings',
      prompt: {
        es: 'Una ferretería tiene un buscador por palabras clave y otro por significado. ¿Qué dos búsquedas van mejor con el de palabras clave? Elija dos.',
        en: 'A hardware store has two search tools. One matches keywords and the other compares meaning. Which two searches suit the keyword tool better? Choose two.',
      },
      hint: {
        es: 'Busque las que no se resuelven con un resultado parecido.',
        en: 'Look for the ones where a similar result won’t do.',
      },
      options: [
        {
          id: 'part-code',
          text: {
            es: 'Tornillo de acero inoxidable TX-4480',
            en: 'Stainless steel screw TX-4480',
          },
          correct: true,
          why: {
            es: 'El cliente quiere ese código y ningún otro. Un código parecido sería otro tornillo.',
            en: 'The customer wants that code and no other. A similar code would be a different screw.',
          },
        },
        {
          id: 'invoice',
          text: {
            es: 'Copia de la factura 90117',
            en: 'A copy of invoice 90117',
          },
          correct: true,
          why: {
            es: 'Las facturas 90117 y 90118 se parecen mucho y son de compras distintas. Hace falta la coincidencia exacta.',
            en: 'Invoices 90117 and 90118 look alike and belong to different purchases. Only an exact match will do.',
          },
        },
        {
          id: 'hang-picture',
          text: {
            es: 'Algo para colgar un cuadro de 12 kilos',
            en: 'Something to hang a 12-kilo picture',
          },
          correct: false,
          why: {
            es: 'El producto se llama «ancla para pared», y el cliente no lo sabe. La búsqueda por significado puede encontrarlo a partir de lo que el cliente describe.',
            en: 'The product is called a “wall anchor”, and the customer doesn’t know it. Searching by meaning can connect the need with the product.',
          },
        },
        {
          id: 'rain-paint',
          text: {
            es: 'Pintura que aguante la lluvia',
            en: 'Paint that can take the rain',
          },
          correct: false,
          why: {
            es: 'La lata dice «para exteriores». Es la misma idea con otras palabras.',
            en: 'The can says “for outdoor use”. It is the same idea in different words.',
          },
        },
        {
          id: 'rusty-gate',
          text: {
            es: 'Cómo dejar como nueva una reja vieja',
            en: 'How to make an old gate look new',
          },
          correct: false,
          why: {
            es: 'El artículo que ayuda se titula «Quitar el óxido y pintar metal». Solo comparten la idea.',
            en: 'The article that helps is called “Remove rust and paint metal”. All they share is the idea.',
          },
        },
      ],
    },
    {
      id: 'practice-changed-model',
      type: 'single',
      objective: 'place-embeddings',
      prompt: {
        es: 'Un hotel cambia el modelo de embeddings de su asistente con RAG y no toca nada más. Desde ese día, la búsqueda trae documentos que no tienen que ver con la pregunta. ¿Qué falta?',
        en: 'A hotel changes the embedding model in its RAG assistant and nothing else. Since that day, the search brings back documents that have nothing to do with the question. What is missing?',
      },
      hint: {
        es: 'Pregúntese si las preguntas y los documentos están en el mismo mapa.',
        en: 'Ask yourself whether the questions and the documents are on the same map.',
      },
      options: [
        {
          id: 'convert-again',
          text: {
            es: 'Convertir otra vez los documentos con el modelo nuevo',
            en: 'Converting the documents again with the new model',
          },
          correct: true,
          why: {
            es: 'Los vectores de un modelo no se comparan bien con los de otro. Al pasar todo por el mismo, la cercanía vuelve a tener sentido.',
            en: 'Vectors from one model don’t compare well with those from another. Once everything goes through the same model, the distances between them mean something again.',
          },
        },
        {
          id: 'larger-window',
          text: {
            es: 'Usar un modelo de lenguaje con una ventana más grande',
            en: 'Using a language model with a bigger window',
          },
          correct: false,
          why: {
            es: 'Cabrían más fragmentos, pero la búsqueda seguiría trayendo los equivocados.',
            en: 'More chunks would fit, but the search would still bring back the wrong ones.',
          },
        },
        {
          id: 'raise-output',
          text: {
            es: 'Subir el máximo de tokens de salida del asistente',
            en: 'Raising the assistant’s maximum number of output tokens',
          },
          correct: false,
          why: {
            es: 'Eso deja terminar respuestas largas. Aquí el problema ocurre antes, al buscar los documentos.',
            en: 'That lets long answers finish. Here the trouble starts earlier, when the documents are searched.',
          },
        },
        {
          id: 'shorter-questions',
          text: {
            es: 'Pedir a los huéspedes preguntas más cortas',
            en: 'Asking guests for shorter questions',
          },
          correct: false,
          why: {
            es: 'Una pregunta corta también se convierte con el modelo nuevo, y los documentos siguen en el mapa viejo.',
            en: 'A short question is converted with the new model too, and the documents are still on the old map.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-two-counts',
      type: 'single',
      objective: 'explain-tokens',
      prompt: {
        es: 'Una editorial pasa el mismo correo por dos modelos. Uno cuenta 220 tokens y el otro, 285. Nadie cambió el texto. ¿Qué explica la diferencia?',
        en: 'A publisher runs the same email through two models. One counts 220 tokens and the other counts 285. Nobody changed the text. What explains the difference?',
      },
      options: [
        {
          id: 'own-tokenizer',
          text: {
            es: 'Los dos modelos usan tokenizadores distintos.',
            en: 'The two models use different tokenizers.',
          },
          correct: true,
          why: {
            es: 'Los dos números son correctos, cada uno para su modelo. Por eso el costo también puede cambiar al pasar de uno a otro.',
            en: 'Both counts are right, each for its own model. That is why the cost can also change when you move from one to the other.',
          },
        },
        {
          id: 'added-answer',
          text: {
            es: 'El segundo modelo sumó los tokens de su respuesta.',
            en: 'The second model added the tokens of its answer.',
          },
          correct: false,
          why: {
            es: 'Los 285 tokens son todos del correo, que es la entrada. Los tokens de la respuesta se cuentan aparte, como salida.',
            en: 'All 285 tokens belong to the email, which is the input. The tokens of the answer are counted separately, as output.',
          },
        },
        {
          id: 'words-or-letters',
          text: {
            es: 'Un modelo cuenta palabras y el otro cuenta letras.',
            en: 'One model counts words and the other counts letters.',
          },
          correct: false,
          why: {
            es: 'Los dos cuentan tokens, que suelen ser más largos que una letra y a veces más cortos que una palabra.',
            en: 'Both count tokens, which are usually longer than a letter and sometimes shorter than a word.',
          },
        },
        {
          id: 'read-twice',
          text: {
            es: 'El segundo modelo leyó dos veces una parte del correo.',
            en: 'The second model read part of the email twice.',
          },
          correct: false,
          why: {
            es: 'El número de tokens queda fijo al cortar el texto, antes de que el modelo trabaje con él.',
            en: 'The count is settled when the text is cut, before the model works on it.',
          },
        },
      ],
    },
    {
      id: 'quiz-low-estimate',
      type: 'multiple',
      objective: 'explain-tokens',
      prompt: {
        es: 'Una mueblería cuenta las palabras de sus mensajes para calcular los tokens, y siempre le salen menos de los reales. ¿Qué dos razones lo explican? Elija dos.',
        en: 'A furniture store counts the words in its messages to work out the tokens, and it always comes up short. Which two reasons explain it? Choose two.',
      },
      options: [
        {
          id: 'split-words',
          text: {
            es: 'Las palabras poco comunes quedan en varias piezas.',
            en: 'Uncommon words stay in several pieces.',
          },
          correct: true,
          why: {
            es: 'Un apellido o el nombre comercial de una silla puede gastar varios tokens y ser una sola palabra.',
            en: 'A surname or the name of a chair can use several tokens and still be a single word.',
          },
        },
        {
          id: 'punctuation',
          text: {
            es: 'Los signos de puntuación pueden ser tokens.',
            en: 'Punctuation marks can be tokens.',
          },
          correct: true,
          why: {
            es: 'Una coma o un signo de pregunta no cuenta como palabra y puede ocupar su propio token.',
            en: 'A comma or a question mark doesn’t count as a word and can take up a token of its own.',
          },
        },
        {
          id: 'common-words',
          text: {
            es: 'Las palabras comunes gastan más que las raras.',
            en: 'Common words use more than rare ones.',
          },
          correct: false,
          why: {
            es: 'Es al revés. Lo que el tokenizador vio muchas veces suele caber en una sola pieza.',
            en: 'It is the other way around. What the tokenizer has seen many times tends to fit in one piece.',
          },
        },
        {
          id: 'other-customers',
          text: {
            es: 'El modelo suma los mensajes de otros clientes.',
            en: 'The model adds in messages from other customers.',
          },
          correct: false,
          why: {
            es: 'Cada solicitud cuenta solo su propio prompt y su propia respuesta.',
            en: 'Each request counts only its own prompt and its own answer.',
          },
        },
        {
          id: 'once-per-language',
          text: {
            es: 'El texto se cuenta una vez por cada idioma del modelo.',
            en: 'The text is counted once for each language the model knows.',
          },
          correct: false,
          why: {
            es: 'El texto se corta una sola vez. Lo que cambia con el idioma es el número de piezas que salen.',
            en: 'The text is cut only once. What changes with the language is the number of pieces that come out.',
          },
        },
      ],
    },
    {
      id: 'quiz-total-cost',
      type: 'single',
      objective: 'estimate-cost',
      prompt: {
        es: 'Un modelo cobra 2 dólares por millón de tokens de entrada y 10 dólares por millón de salida (precios inventados). Una solicitud usa 3,000 tokens de entrada y 500 de salida. ¿Cuánto cuesta?',
        en: 'A model charges $2 per million input tokens and $10 per million output tokens (invented prices). A request uses 3,000 input tokens and 500 output tokens. How much does it cost?',
      },
      options: [
        {
          id: 'both-parts',
          text: { es: '0.011 dólares', en: '$0.011' },
          correct: true,
          why: {
            es: '3,000 × 2 ÷ 1,000,000 = 0.006 y 500 × 10 ÷ 1,000,000 = 0.005. La suma es 0.011.',
            en: '3,000 × 2 ÷ 1,000,000 = 0.006 and 500 × 10 ÷ 1,000,000 = 0.005. The sum is 0.011.',
          },
        },
        {
          id: 'input-only',
          text: { es: '0.006 dólares', en: '$0.006' },
          correct: false,
          why: {
            es: 'Eso cuesta la entrada. Faltan los 500 tokens de la respuesta, que añaden 0.005.',
            en: 'That is the cost of the input. The 500 tokens of the answer are missing, and they add 0.005.',
          },
        },
        {
          id: 'all-at-input-price',
          text: { es: '0.007 dólares', en: '$0.007' },
          correct: false,
          why: {
            es: 'Sale de cobrar los 3,500 tokens al precio de entrada. Los de salida tienen un precio distinto.',
            en: 'That comes from billing all 3,500 tokens at the input price. Output tokens have a different price.',
          },
        },
        {
          id: 'all-at-output-price',
          text: { es: '0.035 dólares', en: '$0.035' },
          correct: false,
          why: {
            es: 'Sale de cobrar los 3,500 tokens al precio de salida. La mayoría son de entrada y cuestan menos.',
            en: 'That comes from billing all 3,500 tokens at the output price. Most of them are input and cost less.',
          },
        },
      ],
    },
    {
      id: 'quiz-cut-the-bill',
      type: 'single',
      objective: 'estimate-cost',
      prompt: {
        es: 'El asistente de un gimnasio envía 3,000 tokens de instrucciones en cada solicitud y recibe respuestas de 100 tokens. Un token de salida cuesta cuatro veces lo que uno de entrada. ¿Qué cambio baja más la factura?',
        en: 'A gym’s assistant sends 3,000 tokens of instructions with every request and gets 100-token answers. An output token costs four times as much as an input token. Which change lowers the bill most?',
      },
      options: [
        {
          id: 'halve-instructions',
          text: {
            es: 'Recortar las instrucciones a la mitad',
            en: 'Cutting the instructions in half',
          },
          correct: true,
          why: {
            es: 'Quita 1,500 tokens de entrada en cada solicitud. La respuesta entera cuesta lo mismo que 400 de entrada, así que ahí hay menos que ahorrar.',
            en: 'It removes 1,500 input tokens from every request. The whole answer costs the same as 400 input tokens, so there is less to save there.',
          },
        },
        {
          id: 'halve-answers',
          text: {
            es: 'Pedir respuestas la mitad de largas',
            en: 'Asking for answers half as long',
          },
          correct: false,
          why: {
            es: 'Quita 50 tokens de salida, que cuestan lo mismo que 200 de entrada. Ayuda, pero poco.',
            en: 'It removes 50 output tokens, which cost the same as 200 input tokens. It helps, but only a little.',
          },
        },
        {
          id: 'lower-maximum',
          text: {
            es: 'Bajar el máximo de salida de 4,000 a 1,000 tokens',
            en: 'Lowering the output maximum from 4,000 to 1,000 tokens',
          },
          correct: false,
          why: {
            es: 'Las respuestas tienen 100 tokens y no llegan a ninguno de los dos máximos. Amazon Bedrock cobra los tokens que de verdad se usan.[^bedrock-token-quotas]',
            en: 'The answers are 100 tokens long and don’t reach either maximum. Amazon Bedrock bills for the tokens that are actually used.[^bedrock-token-quotas]',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Usar un modelo con una ventana de contexto más grande',
            en: 'Using a model with a bigger context window',
          },
          correct: false,
          why: {
            es: 'La ventana dice cuánto cabe. El gimnasio seguiría enviando los mismos 3,000 tokens.',
            en: 'The window says how much fits. The gym would still send the same 3,000 tokens.',
          },
        },
      ],
    },
    {
      id: 'quiz-long-chat',
      type: 'single',
      objective: 'separate-limits',
      prompt: {
        es: 'Después de una conversación muy larga, el asistente de un banco ya no toma en cuenta lo que la clienta explicó en su primer mensaje. ¿Qué es lo más probable?',
        en: 'After a very long conversation, a bank’s assistant no longer takes into account what the customer explained in her first message. What is most likely?',
      },
      options: [
        {
          id: 'window-full',
          text: {
            es: 'La conversación ya no cabe en la ventana y el principio quedó fuera.',
            en: 'The conversation no longer fits in the window and the beginning was left out.',
          },
          correct: true,
          why: {
            es: 'Todos los mensajes y las respuestas comparten la ventana. Al llenarse, lo más antiguo puede perderse.',
            en: 'All the messages and answers share the window. When it fills up, the oldest part can be lost.',
          },
        },
        {
          id: 'retrained',
          text: {
            es: 'El modelo se entrenó con la conversación y olvidó el primer mensaje.',
            en: 'The model was trained on the conversation and forgot the first message.',
          },
          correct: false,
          why: {
            es: 'El entrenamiento ocurre antes, con otros datos. Al conversar, el modelo trabaja con lo que cabe en la ventana.',
            en: 'Training happens earlier, on other data. In a conversation, the model works with what fits in the window.',
          },
        },
        {
          id: 'output-maximum',
          text: {
            es: 'El máximo de tokens de salida borró los mensajes más antiguos.',
            en: 'The maximum number of output tokens erased the oldest messages.',
          },
          correct: false,
          why: {
            es: 'Ese máximo limita lo que el modelo escribe en cada respuesta. No quita mensajes anteriores.',
            en: 'That maximum limits what the model writes in each answer. It doesn’t remove earlier messages.',
          },
        },
        {
          id: 'embedding-gone',
          text: {
            es: 'El primer mensaje se convirtió en números y ya no se puede leer.',
            en: 'The first message was turned into numbers and can’t be read anymore.',
          },
          correct: false,
          why: {
            es: 'Todo el texto que recibe un modelo se convierte en números, también el último mensaje. Eso no hace que se pierda.',
            en: 'All the text a model receives is turned into numbers, the latest message included. That doesn’t make the model lose it.',
          },
        },
      ],
    },
    {
      id: 'quiz-raised-maximum',
      type: 'single',
      objective: 'separate-limits',
      prompt: {
        es: 'Un periódico sube el máximo de tokens de salida de 500 a 4,000 porque quiere resúmenes más largos. Siguen saliendo de unos 300 tokens. ¿Por qué?',
        en: 'A newspaper raises the maximum number of output tokens from 500 to 4,000 because it wants longer summaries. They still come out at about 300 tokens. Why?',
      },
      options: [
        {
          id: 'only-a-ceiling',
          text: {
            es: 'El máximo es un tope, y el modelo puede terminar antes.',
            en: 'The maximum is a ceiling, and the model can finish before reaching it.',
          },
          correct: true,
          why: {
            es: 'Los resúmenes ya estaban por debajo de 500, así que subir el tope no cambió nada. El largo se pide en el prompt.',
            en: 'The summaries were already under 500, so raising the ceiling changed nothing. Ask for the length in the prompt.',
          },
        },
        {
          id: 'needs-training',
          text: {
            es: 'El cambio empieza a valer cuando el modelo se entrena otra vez.',
            en: 'The change takes effect when the model is trained again.',
          },
          correct: false,
          why: {
            es: 'El máximo se envía con cada solicitud, así que el nuevo vale de inmediato. No cambia el modelo.',
            en: 'The maximum is sent with each request, so the new one applies right away. It doesn’t change the model.',
          },
        },
        {
          id: 'smaller-window',
          text: {
            es: 'La ventana de contexto se achicó al subir el máximo de salida.',
            en: 'The context window shrank when the output maximum went up.',
          },
          correct: false,
          why: {
            es: 'El tamaño de la ventana es propio del modelo. Fijar otro máximo de salida no lo cambia.',
            en: 'The size of the window belongs to the model. Setting another output maximum doesn’t change it.',
          },
        },
        {
          id: 'shared-among-answers',
          text: {
            es: 'Los 4,000 tokens se reparten entre todos los resúmenes del día.',
            en: 'The 4,000 tokens are divided among all of the day’s summaries.',
          },
          correct: false,
          why: {
            es: 'El máximo vale para una sola respuesta. Cada resumen tiene su propio tope de 4,000.',
            en: 'The maximum applies to a single answer. Each summary has its own ceiling of 4,000.',
          },
        },
      ],
    },
    {
      id: 'quiz-job-board',
      type: 'single',
      objective: 'read-similarity',
      prompt: {
        es: 'Una bolsa de empleo compara la frase «busco trabajo de noche» con tres anuncios. Las similitudes coseno son 0.86 para «Vigilante, turno nocturno», 0.31 para «Ventas por la mañana» y 0.07 para «Noche de cine gratis» (valores inventados). ¿Qué se puede concluir?',
        en: 'A job board compares the phrase “looking for night work” with three ads. The cosine similarities are 0.86 for “Security guard, 11 p.m. to 7 a.m.”, 0.31 for “Morning sales position” and 0.07 for “Free movie night” (invented values). What can you conclude?',
      },
      options: [
        {
          id: 'closest-meaning',
          text: {
            es: 'El anuncio de vigilante es el que más se parece en significado.',
            en: 'The security guard ad is the closest in meaning.',
          },
          correct: true,
          why: {
            es: '0.86 es el valor más cercano a 1. El anuncio dice lo que busca la persona sin repetir ninguna de sus palabras.',
            en: '0.86 is the value nearest to 1. The ad says what the person is looking for without repeating any of their words.',
          },
        },
        {
          id: 'opposite-meaning',
          text: {
            es: 'El anuncio de cine dice lo contrario de lo que busca la persona.',
            en: 'The movie ad says the opposite of what the person wants.',
          },
          correct: false,
          why: {
            es: 'Un valor cercano a 0 indica que los textos hablan de cosas distintas. Hablar de otra cosa no es decir lo contrario.',
            en: 'A value near 0 tells you the texts are about different things. Being about something else is not the same as saying the opposite.',
          },
        },
        {
          id: 'still-open',
          text: {
            es: 'El puesto de vigilante tiene un 86% de probabilidad de seguir disponible.',
            en: 'The security guard job is 86% likely to still be open.',
          },
          correct: false,
          why: {
            es: 'La similitud compara textos y no revisa vacantes. Un anuncio vencido daría el mismo 0.86.',
            en: 'Similarity compares texts and doesn’t check for openings. An expired ad would give the same 0.86.',
          },
        },
        {
          id: 'missed-word',
          text: {
            es: 'El anuncio de cine debió quedar primero, porque dice «noche».',
            en: 'The movie ad should have come first, because it says “night”.',
          },
          correct: false,
          why: {
            es: 'Así ordenaría una búsqueda por palabras. Los embeddings comparan lo que quiere decir el texto completo.',
            en: 'That is how a search by words would rank them. Embeddings compare what the whole text means.',
          },
        },
      ],
    },
    {
      id: 'quiz-museum-vectors',
      type: 'single',
      objective: 'read-similarity',
      prompt: {
        es: 'Un museo pasa las descripciones de sus obras por un modelo de embeddings. ¿Qué recibe por cada descripción?',
        en: 'A museum runs the descriptions of its artworks through an embedding model. What does it get for each description?',
      },
      options: [
        {
          id: 'comparable-vector',
          text: {
            es: 'Un vector que se puede comparar con los de otras obras',
            en: 'A vector that can be compared with those of other artworks',
          },
          correct: true,
          why: {
            es: 'Con esos vectores, el museo puede encontrar obras parecidas aunque sus descripciones usen otras palabras.',
            en: 'With those vectors, the museum can find similar artworks even when their descriptions use different words.',
          },
        },
        {
          id: 'short-summary',
          text: {
            es: 'Un resumen corto que los visitantes pueden leer',
            en: 'A short summary that visitors can read',
          },
          correct: false,
          why: {
            es: 'Eso lo escribe un modelo de lenguaje. Un modelo de embeddings devuelve números.',
            en: 'A language model writes that. An embedding model returns numbers.',
          },
        },
        {
          id: 'keyword-list',
          text: {
            es: 'Una lista de sus palabras clave, ordenadas por importancia',
            en: 'A list of its keywords, in order of importance',
          },
          correct: false,
          why: {
            es: 'Las palabras clave sirven para buscar coincidencias exactas. Los números del vector no corresponden a palabras de la lista.',
            en: 'Keywords help you look for exact matches. The numbers in the vector don’t stand for words on a list.',
          },
        },
        {
          id: 'zipped-copy',
          text: {
            es: 'Una copia comprimida para recuperar luego el texto original',
            en: 'A compressed copy for getting the original text back later',
          },
          correct: false,
          why: {
            es: 'Un embedding pierde detalles del texto. El museo tiene que guardar las descripciones originales aparte.',
            en: 'An embedding loses detail from the text. The museum has to keep the original descriptions separately.',
          },
        },
      ],
    },
    {
      id: 'quiz-parental-leave',
      type: 'single',
      objective: 'place-embeddings',
      prompt: {
        es: 'Un empleado busca «días libres porque nació mi hija» en el sitio interno de su empresa. El documento correcto se titula «Licencia de paternidad», y el buscador por palabras clave no lo muestra. ¿Qué lo resolvería?',
        en: 'An employee searches for “days off because my daughter was born” on the company’s internal site. The right document is called “Paternity leave policy”, and the keyword search doesn’t show it. What would fix it?',
      },
      options: [
        {
          id: 'compare-embeddings',
          text: {
            es: 'Agregar una búsqueda que compare embeddings',
            en: 'Adding a search that compares embeddings',
          },
          correct: true,
          why: {
            es: 'Los dos textos tratan de lo mismo con palabras distintas. La búsqueda semántica puede acercarlos.',
            en: 'The two texts are about the same thing in different words. Semantic search can bring them together.',
          },
        },
        {
          id: 'match-every-word',
          text: {
            es: 'Exigir que coincidan todas las palabras',
            en: 'Requiring every search word to match',
          },
          correct: false,
          why: {
            es: 'Eso vuelve la búsqueda más estricta. El título no tiene ninguna de las palabras que escribió el empleado.',
            en: 'That makes the search stricter. The title has none of the words the employee typed.',
          },
        },
        {
          id: 'bigger-window',
          text: {
            es: 'Elegir un modelo con una ventana más grande',
            en: 'Choosing a model with a bigger window',
          },
          correct: false,
          why: {
            es: 'Una ventana más grande deja entrar más texto, pero el buscador seguiría sin encontrar el documento correcto.',
            en: 'A bigger window lets more text in, but the search still wouldn’t find the right document.',
          },
        },
        {
          id: 'more-tokens',
          text: {
            es: 'Dividir el título del documento en más tokens',
            en: 'Splitting the document’s title into more tokens',
          },
          correct: false,
          why: {
            es: 'Cortar «paternidad» en pedazos no la convierte en «nació mi hija». Siguen siendo palabras distintas.',
            en: 'Cutting “paternity” into pieces doesn’t turn it into “my daughter was born”. They are still different words.',
          },
        },
      ],
    },
    {
      id: 'quiz-rag-jobs',
      type: 'multiple',
      objective: 'place-embeddings',
      prompt: {
        es: 'Una escuela usa RAG para responder preguntas sobre su reglamento. ¿Qué dos trabajos hace el modelo de embeddings? Elija dos.',
        en: 'A school uses RAG to answer questions about its student handbook. Which two jobs does the embedding model do? Choose two.',
      },
      options: [
        {
          id: 'embed-chunks',
          text: {
            es: 'Convertir en vectores los fragmentos del reglamento',
            en: 'Turning the chunks of the handbook into vectors',
          },
          correct: true,
          why: {
            es: 'Lo hace antes de la primera pregunta, para que haya con qué compararla.',
            en: 'It does this before the first question, so there is something to compare it with.',
          },
        },
        {
          id: 'embed-question',
          text: {
            es: 'Convertir en un vector la pregunta de cada familia',
            en: 'Turning each family’s question into a vector',
          },
          correct: true,
          why: {
            es: 'Lo hace en cada consulta. Tiene que ser el mismo modelo que convirtió el reglamento.',
            en: 'It does this for every question. It has to be the same model that converted the handbook.',
          },
        },
        {
          id: 'write-answer',
          text: {
            es: 'Escribir la respuesta que recibe la familia',
            en: 'Writing the answer the family receives',
          },
          correct: false,
          why: {
            es: 'Eso lo hace el modelo de lenguaje, que recibe la pregunta junto con los fragmentos encontrados.',
            en: 'The language model does that. It receives the question together with the chunks that were found.',
          },
        },
        {
          id: 'store-vectors',
          text: {
            es: 'Guardar los vectores y devolver los más cercanos',
            en: 'Keeping the vectors and returning the nearest ones',
          },
          correct: false,
          why: {
            es: 'De eso se encarga el almacén de vectores. El modelo solo los calcula.',
            en: 'The vector store takes care of that. The model only works them out.',
          },
        },
        {
          id: 'check-date',
          text: {
            es: 'Revisar que el reglamento esté vigente',
            en: 'Checking that the handbook is up to date',
          },
          correct: false,
          why: {
            es: 'Un embedding no sabe si un texto venció. La escuela tiene que mantener sus documentos al día.',
            en: 'An embedding doesn’t know whether a text is out of date. The school has to keep its documents current.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-token',
      front: { es: '¿Qué es un token?', en: 'What is a token?' },
      back: {
        es: 'Una pieza de texto: una palabra, una parte de una palabra o un signo de puntuación.',
        en: 'A piece of text: a word, part of a word or a punctuation mark.',
      },
    },
    {
      id: 'card-exact-count',
      front: {
        es: '¿Cómo se sabe cuántos tokens gasta un texto?',
        en: 'How do you find out how many tokens a text uses?',
      },
      back: {
        es: 'Cuente los tokens con el modelo que va a usar. El número cambia de un modelo a otro y también con el idioma.',
        en: 'Count them with the model you are going to use. The count changes from one model to another, and with the language too.',
      },
    },
    {
      id: 'card-cost',
      front: {
        es: '¿Qué tokens se pagan en una solicitud?',
        en: 'Which tokens do you pay for in a request?',
      },
      back: {
        es: 'Los de entrada, que son todo el prompt, y los de salida, que son la respuesta. Cada uno a su precio.',
        en: 'Input tokens, which are the whole prompt, and output tokens, which are the answer. Each at its own price.',
      },
    },
    {
      id: 'card-window',
      front: {
        es: '¿Qué tiene que caber en la ventana de contexto?',
        en: 'What shares the context window?',
      },
      back: {
        es: 'Las instrucciones, los mensajes anteriores, los textos agregados, la pregunta y la respuesta.',
        en: 'The instructions, the earlier messages, any added text, the question and the answer.',
      },
    },
    {
      id: 'card-output-maximum',
      front: {
        es: '¿Qué pasa si sube el máximo de tokens de salida?',
        en: 'What happens if you raise the maximum number of output tokens?',
      },
      back: {
        es: 'El modelo tiene más espacio, pero puede terminar antes. El largo se pide en el prompt.',
        en: 'The model has more room, but it can finish before using it. Ask for the length in the prompt.',
      },
    },
    {
      id: 'card-embedding',
      front: { es: '¿Qué es un embedding?', en: 'What is an embedding?' },
      back: {
        es: 'Un vector hecho para comparar significados. Dos textos que dicen algo parecido apuntan en direcciones parecidas.',
        en: 'A vector made for comparing meanings. Two texts that say something similar point in similar directions.',
      },
    },
    {
      id: 'card-similarity',
      front: {
        es: '¿Qué indica una similitud coseno cerca de 1? ¿Y cerca de 0?',
        en: 'What does a cosine similarity near 1 tell you? And near 0?',
      },
      back: {
        es: 'Cerca de 1, los textos dicen casi lo mismo. Cerca de 0, hablan de cosas distintas.',
        en: 'Near 1, the texts say almost the same thing. Near 0, they are about different things.',
      },
    },
    {
      id: 'card-search',
      front: {
        es: 'Un cliente busca un número de pedido. ¿Qué búsqueda conviene?',
        en: 'A customer searches for an order number. Which search fits?',
      },
      back: {
        es: 'La de palabras clave, porque el número tiene que coincidir. La semántica sirve cuando la idea está dicha con otras palabras.',
        en: 'Keyword search, because the number has to match. Semantic search helps when the same idea is put in different words.',
      },
    },
    {
      id: 'card-rag',
      front: {
        es: 'En RAG, ¿qué hace cada modelo?',
        en: 'In RAG, what does each model do?',
      },
      back: {
        es: 'El de embeddings convierte los fragmentos y la pregunta en vectores. El de lenguaje escribe la respuesta con los fragmentos encontrados.',
        en: 'The embedding model turns the chunks and the question into vectors. The language model writes the answer from the chunks that were found.',
      },
    },
    {
      id: 'card-same-model',
      front: {
        es: '¿Qué hay que hacer al cambiar de modelo de embeddings?',
        en: 'What do you have to do when you change embedding models?',
      },
      back: {
        es: 'Convertir otra vez todos los documentos. La pregunta y los documentos pasan por el mismo modelo.',
        en: 'Convert all the documents again. The question and the documents go through the same model.',
      },
    },
  ],
}
