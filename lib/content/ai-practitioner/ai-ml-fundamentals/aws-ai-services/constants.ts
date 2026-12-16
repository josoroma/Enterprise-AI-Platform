import type { Lesson } from '@/lib/content/schema'

export const AWS_AI_SERVICES: Lesson = {
  id: 'aws-ai-services',
  title: {
    es: 'Lo que entra y lo que sale indican qué servicio usar',
    en: 'What goes in and what comes out point to the service',
  },
  summary: {
    es: 'En una radio donde nadie sabe entrenar modelos hay una entrevista por traducir, cartas por leer y un teléfono que no deja de sonar. Encuentre el servicio de IA de AWS que hace cada trabajo, según lo que recibe y lo que entrega, y reconozca qué trabajo pide un modelo propio.',
    en: 'At a radio station where nobody knows how to train a model, there is an interview to translate, letters to read and a phone that never stops ringing. Find the AWS AI service that does each job, based on what it takes and what it returns, and spot the job that needs a model of your own.',
  },
  minutes: 28,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'match-service',
      text: {
        es: 'Elegir el servicio de IA de AWS que corresponde a lo que entra y lo que debe salir.',
        en: 'Choose the AWS AI service that matches what goes in and what must come out.',
      },
      tasks: ['1.2'],
      sections: ['in-and-out', 'speech-and-text', 'images-documents-tastes'],
    },
    {
      id: 'separate-similar',
      text: {
        es: 'Distinguir servicios que suelen confundirse, como Transcribe y Polly, o Rekognition y Textract.',
        en: 'Tell apart services that are often confused, such as Transcribe and Polly, or Rekognition and Textract.',
      },
      tasks: ['1.2'],
      sections: ['speech-and-text', 'images-documents-tastes'],
    },
    {
      id: 'recognize-applications',
      text: {
        es: 'Identificar a qué aplicación de la IA corresponde un caso real.',
        en: 'Identify which application of AI a real case belongs to.',
      },
      tasks: ['1.2'],
      sections: ['familiar-applications'],
    },
    {
      id: 'ready-or-own',
      text: {
        es: 'Decidir entre un servicio listo para usar y un modelo propio en SageMaker AI.',
        en: 'Decide between a ready-made service and a model of your own in SageMaker AI.',
      },
      tasks: ['1.2'],
      sections: ['build-your-own'],
    },
  ],
  sections: [
    {
      id: 'in-and-out',
      title: {
        es: 'Fíjese en qué entra y qué debe salir',
        en: 'Look at what goes in and what must come out',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Efua produce el programa de la mañana en una radio comunitaria de Cape Coast, Ghana. Grabó en inglés una entrevista con un pescador y quiere emitirla también en francés, para los oyentes de Costa de Marfil que siguen la radio por internet.',
            en: 'Efua produces the morning show at a community radio station in Cape Coast, Ghana. She recorded an interview with a fisherman in English and wants to broadcast it in French too, for the listeners in Côte d’Ivoire who follow the station online.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La entrevista es apenas el comienzo de su lista. Hay 400 comentarios sin leer, mensajes de voz sin escuchar, cartas escritas a mano, un archivo de fotos sin descripción y un teléfono que no deja de sonar. En la radio nadie sabe entrenar modelos, y el presupuesto es pequeño.',
            en: 'The interview is only the first item on her list. There are 400 unread comments, voice messages nobody has listened to, letters written by hand, a photo archive with no captions and a phone that never stops ringing. Nobody at the station knows how to train a model, and the budget is small.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'AWS tiene servicios que ya saben hacer trabajos como estos. Empiece por la entrevista: entra voz en inglés y tiene que salir voz en francés. Agregue un servicio, mire qué entrega y busque otro que reciba eso.',
            en: 'AWS has services that already know how to do jobs like these. Start with the interview: speech in English goes in, and speech in French has to come out. Add a service, see what it gives you, and look for another one that takes that.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Dos nombres dan una pista: «transcribe» quiere decir transcribir y «translate», traducir. Si el trabajo se detiene en un servicio, «Lo que está viendo» dice por qué: o ese servicio no recibe lo que le llegó, o lo recibe y entrega otra cosa. Cuando termine la entrevista, siga con los otros cinco trabajos.',
            en: 'Two of the names, Transcribe and Translate, are a clue. If the job stops at a service, “What you are seeing” says why: either that service doesn’t take what reached it, or it does and gives something else. When the interview is done, go on to the other five jobs.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'chain-builder',
            connectorKind: 'service',
            forms: [
              {
                id: 'audio-en',
                label: {
                  es: 'Voz en inglés',
                  en: 'Speech in English',
                },
                mark: 'audio',
                sample: {
                  es: 'Una voz: «The boats leave at five…»',
                  en: 'A voice: “The boats leave at five…”',
                },
              },
              {
                id: 'text-en',
                label: {
                  es: 'Texto en inglés',
                  en: 'Text in English',
                },
                mark: 'text',
                sample: {
                  es: 'The boats leave at five. I love Cape Coast.',
                  en: 'The boats leave at five. I love Cape Coast.',
                  lang: 'en',
                },
              },
              {
                id: 'text-fr',
                label: {
                  es: 'Texto en francés',
                  en: 'Text in French',
                },
                mark: 'text',
                sample: {
                  es: 'Les bateaux partent à cinq heures. J’adore Cape Coast.',
                  en: 'Les bateaux partent à cinq heures. J’adore Cape Coast.',
                  lang: 'fr',
                },
              },
              {
                id: 'audio-fr',
                label: {
                  es: 'Voz en francés',
                  en: 'Speech in French',
                },
                mark: 'audio',
                sample: {
                  es: 'Una voz: «Les bateaux partent…»',
                  en: 'A voice: “Les bateaux partent…”',
                },
              },
              {
                id: 'insights',
                label: {
                  es: 'Nombres y sentimiento',
                  en: 'Names and sentiment',
                },
                mark: 'labels',
                sample: {
                  es: 'Cape Coast · positivo',
                  en: 'Cape Coast · positive',
                },
              },
              {
                id: 'photo',
                label: {
                  es: 'Foto',
                  en: 'Photo',
                },
                mark: 'photo',
                sample: {
                  es: 'Una playa con cuatro botes',
                  en: 'A beach with four boats',
                },
              },
              {
                id: 'photo-labels',
                label: {
                  es: 'Lo que muestra la foto',
                  en: 'What the photo shows',
                },
                mark: 'labels',
                sample: {
                  es: 'Bote · playa · persona',
                  en: 'Boat · beach · person',
                },
              },
              {
                id: 'scan',
                label: {
                  es: 'Carta escaneada',
                  en: 'Scanned letter',
                },
                mark: 'photo',
                sample: {
                  es: 'Una carta escrita con tinta azul',
                  en: 'A letter written in blue ink',
                },
              },
              {
                id: 'call',
                label: {
                  es: 'Llamada de una oyente',
                  en: 'Call from a listener',
                },
                mark: 'call',
                sample: {
                  es: '«Quiero pedir una canción»',
                  en: '“I want to request a song”',
                },
              },
              {
                id: 'request',
                label: {
                  es: 'Datos completos',
                  en: 'Complete details',
                },
                mark: 'table',
                sample: {
                  es: 'Canción: «Mar en calma» · Para: Ama',
                  en: 'Song: “Calm Sea” · For: Ama',
                },
              },
            ],
            connectors: [
              {
                id: 'transcribe',
                name: {
                  es: 'Amazon Transcribe',
                  en: 'Amazon Transcribe',
                },
                steps: [
                  {
                    from: 'audio-en',
                    to: 'text-en',
                  },
                ],
              },
              {
                id: 'translate',
                name: {
                  es: 'Amazon Translate',
                  en: 'Amazon Translate',
                },
                steps: [
                  {
                    from: 'text-en',
                    to: 'text-fr',
                  },
                ],
              },
              {
                id: 'polly',
                name: {
                  es: 'Amazon Polly',
                  en: 'Amazon Polly',
                },
                steps: [
                  {
                    from: 'text-en',
                    to: 'audio-en',
                  },
                  {
                    from: 'text-fr',
                    to: 'audio-fr',
                  },
                ],
              },
              {
                id: 'comprehend',
                name: {
                  es: 'Amazon Comprehend',
                  en: 'Amazon Comprehend',
                },
                steps: [
                  {
                    from: 'text-en',
                    to: 'insights',
                  },
                  {
                    from: 'text-fr',
                    to: 'insights',
                  },
                ],
              },
              {
                id: 'rekognition',
                name: {
                  es: 'Amazon Rekognition',
                  en: 'Amazon Rekognition',
                },
                steps: [
                  {
                    from: 'photo',
                    to: 'photo-labels',
                  },
                ],
              },
              {
                id: 'textract',
                name: {
                  es: 'Amazon Textract',
                  en: 'Amazon Textract',
                },
                steps: [
                  {
                    from: 'scan',
                    to: 'text-en',
                  },
                ],
              },
              {
                id: 'lex',
                name: {
                  es: 'Amazon Lex',
                  en: 'Amazon Lex',
                },
                steps: [
                  {
                    from: 'call',
                    to: 'request',
                  },
                ],
              },
            ],
            orders: [
              {
                id: 'interview',
                text: {
                  es: 'Emitir en francés una entrevista en inglés',
                  en: 'Broadcast an English interview in French',
                },
                from: 'audio-en',
                to: 'audio-fr',
                why: {
                  es: 'Ninguno de los tres lo hace solo: uno escribe, otro traduce y el último lee.',
                  en: 'None of the three does it alone: one writes, one translates and the last one reads.',
                },
              },
              {
                id: 'comments',
                text: {
                  es: 'Saber si los 400 comentarios son positivos o negativos',
                  en: 'Find out whether the 400 comments are positive or negative',
                },
                from: 'text-en',
                to: 'insights',
                why: {
                  es: 'Los comentarios ya son texto, así que basta un servicio que los analice.',
                  en: 'The comments are already text, so one service that analyzes it is enough.',
                },
              },
              {
                id: 'letters',
                text: {
                  es: 'Leer al aire las cartas escritas a mano',
                  en: 'Read the handwritten letters on air',
                },
                from: 'scan',
                to: 'audio-en',
                why: {
                  es: 'Primero hay que leer la letra a mano; después, decirla en voz alta.',
                  en: 'First the handwriting has to be read, and then said out loud.',
                },
              },
              {
                id: 'archive',
                text: {
                  es: 'Encontrar las fotos del archivo en las que hay botes',
                  en: 'Find the photos in the archive that show boats',
                },
                from: 'photo',
                to: 'photo-labels',
                why: {
                  es: 'Entra una foto y salen los nombres de lo que aparece en ella. Textract también recibe fotos, y lo que busca es texto.',
                  en: 'A photo goes in and the names of what it shows come out. Textract accepts photos too, and what it looks for is text.',
                },
              },
              {
                id: 'voice-messages',
                text: {
                  es: 'Saber qué sienten quienes dejan mensajes de voz',
                  en: 'Find out how people who leave voice messages feel',
                },
                from: 'audio-en',
                to: 'insights',
                why: {
                  es: 'El análisis trabaja con texto, y por eso antes hay que transcribir.',
                  en: 'The analysis works on text, so the audio is transcribed first.',
                },
              },
              {
                id: 'song-request',
                text: {
                  es: 'Atender las llamadas que piden una canción',
                  en: 'Answer the calls that request a song',
                },
                from: 'call',
                to: 'request',
                why: {
                  es: 'La llamada es una conversación, con preguntas hasta tener la canción y el nombre.',
                  en: 'The call is a conversation, with questions until it has the song and the name.',
                },
              },
            ],
            finding: {
              es: 'Lo que entra y lo que sale identifican el servicio. Varios en fila hacen lo que ninguno hace solo.',
              en: 'What goes in and what comes out identify the service. Several in a row do what none of them does alone.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La entrevista necesitó tres servicios en fila. Amazon Transcribe escribió lo que dijo el pescador,[^what-is-transcribe] Amazon Translate pasó ese texto al francés[^what-is-translate] y Amazon Polly lo leyó en voz alta.[^what-is-polly] Cada uno recibió lo que entregó el anterior.',
            en: 'The interview needed three services in a row. Amazon Transcribe wrote down what the fisherman said,[^what-is-transcribe] Amazon Translate turned that text into French[^what-is-translate] and Amazon Polly read it out loud.[^what-is-polly] Each one took what the one before it gave.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Dos preguntas sirven para toda la lista: ¿qué entra y qué debe salir? Los comentarios entran como texto, y basta con Amazon Comprehend, que ya viene entrenado, para saber si son positivos o negativos.[^what-is-comprehend] Los mensajes de voz entran como audio. Comprehend analiza texto, así que antes tienen que pasar por Transcribe.[^what-is-comprehend]',
            en: 'Two questions work for the whole list: what goes in, and what must come out? The comments go in as text, and Amazon Comprehend, which comes already trained, is enough to find out whether they are positive or negative.[^what-is-comprehend] The voice messages go in as audio. Comprehend analyzes text, so they have to go through Transcribe first.[^what-is-comprehend]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para usar todo esto, Efua no compra ninguna computadora. Son [[managed-service|servicios administrados]] (managed services): ella los usa y AWS se ocupa de los servidores.[^aif-c01-domain-1][^what-is-lex] Paga según lo que les envía: Transcribe cobra por los segundos de audio,[^transcribe-pricing] y Translate y Polly, por los caracteres del texto.[^translate-pricing][^polly-pricing] El sitio de la radio les envía el audio o el texto por medio de una [[api|API]], la forma en que un programa le pide algo a otro y recibe la respuesta.',
            en: 'Efua doesn’t buy any computers to use all this. They are [[managed-service|managed services]] (servicios administrados): she uses them and AWS looks after the servers.[^aif-c01-domain-1][^what-is-lex] She pays for what she sends them: Transcribe charges by the second of audio,[^transcribe-pricing] and Translate and Polly by the character of text.[^translate-pricing][^polly-pricing] The station’s website sends them the audio or the text through an [[api|API]], the way one program asks another for something and gets the answer.',
          },
        },
      ],
    },
    {
      id: 'speech-and-text',
      title: {
        es: 'Cinco servicios trabajan con voz y texto',
        en: 'Five services work with speech and text',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Convertir en texto lo que alguien dice se llama [[speech-recognition|reconocimiento de voz]] (speech recognition). Transcribe lo hace con grabaciones o con audio en vivo, y puede distinguir a cada persona que habla.[^what-is-transcribe] Así Efua separa sus preguntas de las respuestas del pescador.',
            en: 'Turning what someone says into text is called [[speech-recognition|speech recognition]] (reconocimiento de voz). Transcribe does it with recordings or live audio, and it can tell the speakers apart.[^what-is-transcribe] That way Efua can separate her questions from the fisherman’s answers.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Polly va en sentido contrario: recibe un texto y lo lee en voz alta. Eso es [[speech-synthesis|síntesis de voz]] (speech synthesis).[^what-is-polly] Ninguno de los dos cambia el idioma. De eso se encarga Translate, que recibe texto y entrega texto en otro idioma.[^what-is-translate] No trabaja con audio, y por eso la entrevista pasó antes por Transcribe.',
            en: 'Polly goes the other way: it takes a text and reads it out loud. That is [[speech-synthesis|speech synthesis]] (síntesis de voz).[^what-is-polly] Neither of them changes the language. Translate does that: it takes text and returns text in another language.[^what-is-translate] It doesn’t work with audio, which is why the interview went through Transcribe first.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Comprehend lee un texto y dice qué hay en él: el idioma, los nombres de personas y lugares, las frases clave y el sentimiento. El [[sentiment-analysis|análisis de sentimiento]] (sentiment analysis) indica si un texto es positivo, negativo, neutral o mixto.[^what-is-comprehend] «Me encantó la entrevista, pero el audio se cortaba» trae un elogio y una queja, así que su sentimiento es mixto.',
            en: 'Comprehend reads a text and says what is in it: the language, the names of people and places, the key phrases and the sentiment. [[sentiment-analysis|Sentiment analysis]] (análisis de sentimiento) tells you whether a text is positive, negative, neutral or mixed.[^what-is-comprehend] “I loved the interview, but the sound kept cutting out” has a compliment and a complaint, so its sentiment is mixed.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Comprehend también señala datos personales, como una dirección o un número de teléfono. Y si Efua le da ejemplos propios, aprende a clasificar textos en las categorías que ella elija, como «quejas» y «saludos». Los idiomas que admite dependen de la función.[^what-is-comprehend]',
            en: 'Comprehend also detects personal data, such as an address or a phone number. And if Efua gives it examples of her own, it learns to sort texts into the categories she chooses, such as “complaints” and “greetings”. The languages it supports depend on the feature.[^what-is-comprehend]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Para atender el teléfono hay que conversar. Una oyente llama y dice «quiero pedir una canción», pero no dice cuál ni para quién. Conectado al sistema de llamadas de la radio, Amazon Lex hace preguntas hasta tener los datos que faltan.[^lex-contact-center][^lex-core-concepts] También conversa por escrito, en un chat.[^what-is-lex]',
            en: 'Answering the phone takes a conversation. A listener calls and says “I want to request a song”, but she doesn’t say which one or who it is for. Connected to the station’s phone system, Amazon Lex asks questions until it has the missing details.[^lex-contact-center][^lex-core-concepts] It can also hold the conversation in writing, in a chat.[^what-is-lex]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Lo que la persona quiere lograr es su [[intent|intención]] (intent). Aquí la intención es pedir una canción, y los datos son el título y el nombre de la persona a quien va dedicada, Ama.',
            en: 'What the person wants to get done is their [[intent|intent]] (intención). Here the intent is to request a song, and the details are the title and the name of the person it is for: Ama.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los cinco servicios de voz y texto',
            en: 'The five speech and text services',
          },
          columns: [
            { es: 'Servicio', en: 'Service' },
            { es: 'Qué entra', en: 'What goes in' },
            { es: 'Qué sale', en: 'What comes out' },
          ],
          rows: [
            [
              { es: 'Amazon Transcribe', en: 'Amazon Transcribe' },
              { es: 'Voz', en: 'Speech' },
              { es: 'Texto', en: 'Text' },
            ],
            [
              { es: 'Amazon Polly', en: 'Amazon Polly' },
              { es: 'Texto', en: 'Text' },
              { es: 'Voz', en: 'Speech' },
            ],
            [
              { es: 'Amazon Translate', en: 'Amazon Translate' },
              { es: 'Texto', en: 'Text' },
              { es: 'Texto en otro idioma', en: 'Text in another language' },
            ],
            [
              { es: 'Amazon Comprehend', en: 'Amazon Comprehend' },
              { es: 'Texto', en: 'Text' },
              {
                es: 'Idioma, nombres, frases clave, sentimiento y datos personales',
                en: 'Language, names, key phrases, sentiment and personal data',
              },
            ],
            [
              { es: 'Amazon Lex', en: 'Amazon Lex' },
              {
                es: 'Lo que alguien dice o escribe',
                en: 'What someone says or writes',
              },
              {
                es: 'Una conversación que reúne los datos',
                en: 'A conversation that collects the details',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-tourism-messages',
            type: 'single',
            objective: 'separate-similar',
            prompt: {
              es: 'Una agencia de turismo recibe mensajes de voz en inglés y quiere tenerlos por escrito en español. ¿Qué debe usar?',
              en: 'A tourism agency gets voice messages in English and wants to read them in Spanish. What should it use?',
            },
            options: [
              {
                id: 'transcribe-translate',
                text: {
                  es: 'Transcribe y después Translate',
                  en: 'Transcribe and then Translate',
                },
                correct: true,
                why: {
                  es: 'El audio pasa primero a texto en inglés. Translate recibe ese texto y lo pasa al español.',
                  en: 'The audio first becomes text in English. Translate takes that text and turns it into Spanish.',
                },
              },
              {
                id: 'translate-transcribe',
                text: {
                  es: 'Translate y después Transcribe',
                  en: 'Translate and then Transcribe',
                },
                correct: false,
                why: {
                  es: 'Son los dos servicios correctos en el orden equivocado. Translate no recibe audio, así que el mensaje no pasaría del primer paso.',
                  en: 'These are the right services in the wrong order. Translate doesn’t take audio, so the message wouldn’t get past the first step.',
                },
              },
              {
                id: 'polly-translate',
                text: {
                  es: 'Polly y después Translate',
                  en: 'Polly and then Translate',
                },
                correct: false,
                why: {
                  es: 'Polly lee un texto en voz alta. La agencia ya tiene la voz, y lo que le falta es ponerla por escrito.',
                  en: 'Polly reads a text out loud. The agency already has the voice, and what it needs is to get it in writing.',
                },
              },
              {
                id: 'transcribe-only',
                text: {
                  es: 'Solo Transcribe, con la salida en español',
                  en: 'Only Transcribe, with the output in Spanish',
                },
                correct: false,
                why: {
                  es: 'Transcribe escribe lo que oye en el idioma en que se dijo. El cambio de idioma le toca a Translate.',
                  en: 'Transcribe writes what it hears in the language it was said in. Changing the language is a job for Translate.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'images-documents-tastes',
      title: {
        es: 'Otros tres ven imágenes, leen documentos y recomiendan',
        en: 'Three others look at images, read documents and recommend',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En el estante de Efua hay una caja con fotos del puerto y otra con cartas. Una vez escaneadas, las fotos y las cartas son imágenes para la computadora, pero Efua no busca lo mismo en unas que en otras.',
            en: 'On Efua’s shelf there is a box of photos of the harbor and a box of letters. Once scanned, photos and letters are all images to a computer, but Efua wants something different from each box.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De las fotos quiere saber qué muestran. Amazon Rekognition analiza imágenes y videos, y nombra los objetos y las escenas que detecta, como un bote o una playa.[^what-is-rekognition] Si Efua guarda esos nombres junto a cada foto, después puede buscar «bote». Rekognition también detecta caras y las compara, por ejemplo para ver si dos fotos son de la misma persona, y señala imágenes inapropiadas o violentas.[^what-is-rekognition]',
            en: 'With the photos, she wants to know what they show. Amazon Rekognition analyzes images and video and names the objects and scenes it detects, such as a boat or a beach.[^what-is-rekognition] If Efua saves those names with each photo, she can search for “boat” later. Rekognition also detects faces and compares them, for example to see whether two photos show the same person, and it flags inappropriate or violent images.[^what-is-rekognition]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'De las cartas quiere saber qué dicen. Amazon Textract extrae el texto de documentos escaneados, impreso o a mano, y también reconoce formularios y tablas.[^what-is-textract] Antes de elegirlo, revise los idiomas: al 15 de diciembre de 2026, Textract Core, la parte que extrae el texto, lee letra a mano solo en inglés.[^textract-core-limits] Las cartas de Efua están en inglés, así que le sirve.',
            en: 'With the letters, she wants to know what they say. Amazon Textract extracts the text from scanned documents, printed or handwritten, and recognizes forms and tables too.[^what-is-textract] Check the languages before you choose it: as of December 15, 2026, Textract Core, the part that extracts the text, reads handwriting only in English.[^textract-core-limits] Efua’s letters are in English, so it works for her.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Efua también quiere que el sitio de la radio le muestre a cada persona programas grabados que le puedan gustar. Eso lo hace un [[recommendation-system|sistema de recomendación]] (recommendation system). Amazon Personalize recibe el registro de lo que escuchó cada oyente y entrega sugerencias para cada persona.[^what-is-personalize] Aprende de los datos de la radio, así que Efua necesita tener ese registro.',
            en: 'Efua also wants the station’s website to show each person recorded shows they might like. That is the job of a [[recommendation-system|recommendation system]] (sistema de recomendación). Amazon Personalize takes the record of what each listener played and returns suggestions for each person.[^what-is-personalize] It learns from the station’s data, so Efua needs to have that record.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los otros tres servicios listos para usar',
            en: 'The other three ready-made services',
          },
          columns: [
            { es: 'Servicio', en: 'Service' },
            { es: 'Qué entra', en: 'What goes in' },
            { es: 'Qué sale', en: 'What comes out' },
          ],
          rows: [
            [
              { es: 'Amazon Rekognition', en: 'Amazon Rekognition' },
              { es: 'Fotos y videos', en: 'Photos and video' },
              {
                es: 'Lo que muestran: objetos, escenas, caras o contenido inapropiado',
                en: 'What they show: objects, scenes, faces or inappropriate content',
              },
            ],
            [
              { es: 'Amazon Textract', en: 'Amazon Textract' },
              { es: 'Documentos escaneados', en: 'Scanned documents' },
              {
                es: 'Su texto, sus formularios y sus tablas',
                en: 'Their text, forms and tables',
              },
            ],
            [
              { es: 'Amazon Personalize', en: 'Amazon Personalize' },
              {
                es: 'Lo que cada persona vio, oyó o compró',
                en: 'What each person watched, played or bought',
              },
              {
                es: 'Sugerencias para cada una',
                en: 'Suggestions for each one',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Rekognition y Textract reciben imágenes',
            en: 'Rekognition and Textract both take images',
          },
          body: {
            es: 'Elija por lo que debe salir. Si busca lo que aparece en una escena, use Rekognition, que también detecta las palabras de un letrero.[^what-is-rekognition] Si busca el contenido de un documento, con sus casillas y sus tablas, use Textract.[^what-is-textract]',
            en: 'Choose by what must come out. If you want to know what appears in a scene, use Rekognition, which also detects the words on a sign.[^what-is-rekognition] If you want the content of a document, with its boxes and tables, use Textract.[^what-is-textract]',
          },
        },
      ],
    },
    {
      id: 'familiar-applications',
      title: {
        es: 'Las aplicaciones conocidas se reconocen por su tarea',
        en: 'You can recognize familiar applications by their task',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Una tienda que le sugiere zapatos hace el mismo trabajo que el sitio de la radio cuando sugiere un programa. La guía del examen da ocho ejemplos de aplicaciones de la IA.[^aif-c01-domain-1] Para cuatro de ellas, usted ya conoce un servicio.',
            en: 'A shop that suggests shoes is doing the same job as the station’s website when it suggests a show. The exam guide gives eight examples of AI applications.[^aif-c01-domain-1] You already know a service for four of them.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La visión artificial (computer vision) obtiene información de imágenes y videos. El procesamiento de lenguaje natural, o NLP (natural language processing), trabaja con el lenguaje de las personas, escrito o hablado. Por eso Translate y Lex también hacen NLP.',
            en: 'Computer vision (visión artificial) gets information from images and video. Natural language processing, or NLP (procesamiento de lenguaje natural), works with human language, written or spoken. That is why Translate and Lex do NLP as well.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro aplicaciones con un servicio listo',
            en: 'Four applications with a ready-made service',
          },
          columns: [
            { es: 'Aplicación', en: 'Application' },
            { es: 'Ejemplo', en: 'Example' },
            { es: 'Servicio', en: 'Service' },
          ],
          rows: [
            [
              {
                es: 'Visión artificial',
                en: 'Computer vision',
              },
              {
                es: 'Encontrar los botes en las fotos',
                en: 'Finding the boats in the photos',
              },
              { es: 'Amazon Rekognition', en: 'Amazon Rekognition' },
            ],
            [
              {
                es: 'NLP',
                en: 'NLP',
              },
              {
                es: 'Hallar nombres y sentimiento en los comentarios',
                en: 'Finding names and sentiment in the comments',
              },
              { es: 'Amazon Comprehend', en: 'Amazon Comprehend' },
            ],
            [
              { es: 'Reconocimiento de voz', en: 'Speech recognition' },
              {
                es: 'Poner por escrito una entrevista',
                en: 'Putting an interview in writing',
              },
              { es: 'Amazon Transcribe', en: 'Amazon Transcribe' },
            ],
            [
              { es: 'Sistema de recomendación', en: 'Recommendation system' },
              {
                es: 'Sugerir un programa a cada oyente',
                en: 'Suggesting a show to each listener',
              },
              { es: 'Amazon Personalize', en: 'Amazon Personalize' },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Otras dos aplicaciones buscan patrones en los registros de cada organización. Un [[forecasting|pronóstico]] (forecasting) estima una cantidad futura, como cuántas personas escucharán la radio el domingo, a partir de datos del pasado. La lección anterior contestó una pregunta así con regresión. «Pronóstico» es el nombre de la aplicación, y «regresión», el de una técnica que sirve para hacerla.',
            en: 'Two more applications look for patterns in an organization’s own records. [[forecasting|Forecasting]] (pronóstico) estimates a future amount, such as how many people will listen to the station on Sunday, from past data. The previous lesson answered a question like that with regression. “Forecasting” is the name of the application, and “regression” is the name of one technique for it.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'La [[fraud-detection|detección de fraude]] (fraud detection) señala operaciones que se salen de lo normal, como veinte donaciones en un minuto, cada una con una tarjeta distinta. AWS pone las dos aplicaciones como ejemplos de trabajo para un modelo tradicional (traditional model), es decir, uno entrenado para una sola tarea, con datos de esa tarea.[^responsible-ai-type-of-ai]',
            en: '[[fraud-detection|Fraud detection]] (detección de fraude) flags transactions that are out of the ordinary, such as twenty donations in one minute, each from a different card. AWS gives both applications as examples of work for a traditional model (modelo tradicional), one trained for a single task, on data from that task.[^responsible-ai-type-of-ai]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Quedan dos aplicaciones, que el curso explica más adelante. Una [[knowledge-base|base de conocimientos]] (knowledge base) es un conjunto de documentos propios en el que un asistente busca antes de responder.[^bedrock-knowledge-bases] La IA agéntica (agentic AI) es la de los sistemas que reciben una meta y eligen los pasos para cumplirla.[^responsible-ai-type-of-ai]',
            en: 'That leaves two applications, which later lessons explain. A [[knowledge-base|knowledge base]] (base de conocimientos) is a collection of your own documents that an assistant searches before it answers.[^bedrock-knowledge-bases] Agentic AI (IA agéntica) means systems that are given a goal and choose the steps to reach it.[^responsible-ai-type-of-ai]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuatro aplicaciones que piden algo más',
            en: 'Four applications that need something more',
          },
          columns: [
            { es: 'Aplicación', en: 'Application' },
            { es: 'Ejemplo', en: 'Example' },
            { es: 'Qué hace falta', en: 'What it needs' },
          ],
          rows: [
            [
              { es: 'Pronóstico', en: 'Forecasting' },
              {
                es: 'Cuántos oyentes habrá el domingo',
                en: 'How many listeners there will be on Sunday',
              },
              {
                es: 'Un modelo propio, entrenado con datos de otros domingos',
                en: 'A model of your own, trained on data from other Sundays',
              },
            ],
            [
              { es: 'Detección de fraude', en: 'Fraud detection' },
              {
                es: 'Qué donaciones hay que revisar',
                en: 'Which donations to look into',
              },
              {
                es: 'Un modelo propio, entrenado con las donaciones anteriores',
                en: 'A model of your own, trained on past donations',
              },
            ],
            [
              { es: 'Base de conocimientos', en: 'Knowledge base' },
              {
                es: 'Responder «¿cómo reservo el estudio?»',
                en: 'Answering “How do I book the studio?”',
              },
              {
                es: 'El reglamento de la radio',
                en: 'The station’s rule book',
              },
            ],
            [
              { es: 'IA agéntica', en: 'Agentic AI' },
              {
                es: 'Organizar la visita de un invitado de principio a fin',
                en: 'Arranging a guest’s visit from start to finish',
              },
              {
                es: 'Una meta y acceso a la agenda y al correo',
                en: 'A goal, and access to the calendar and the email',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Usted puede conversar con Lex, con un asistente que tiene una base de conocimientos y con un sistema agéntico, y por eso es fácil confundirlos. Lex reúne los datos de una tarea que usted definió.[^lex-core-concepts] El asistente con una base de conocimientos responde con lo que dicen sus documentos. El sistema agéntico decide qué hacer después según lo que va encontrando.[^responsible-ai-type-of-ai]',
            en: 'You can hold a conversation with Lex, with an assistant that has a knowledge base and with an agentic system, which is why people mix them up. Lex collects the details of a task you defined.[^lex-core-concepts] The assistant with a knowledge base answers from what your documents say. The agentic system decides what to do next from what it finds along the way.[^responsible-ai-type-of-ai]',
          },
        },
      ],
    },
    {
      id: 'build-your-own',
      title: {
        es: 'Cuando ningún servicio listo alcanza, hace falta un modelo propio',
        en: 'When no ready-made service is enough, you need a model of your own',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En la lista de Efua queda una pregunta. La radio vive de lo que donan sus oyentes, y desde hace cinco años guarda quién dio, cuánto y cuándo. Efua quiere saber qué donantes están por dejar de donar, para llamarlos a tiempo.',
            en: 'There is one question left on Efua’s list. The station lives on what its listeners donate, and over five years it has kept a record of who gave, how much and when. She wants to know which donors are about to stop, so she can call them in time.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Entran los registros de la radio y debe salir una lista de personas. Ninguno de los ocho servicios hace eso. Personalize también aprende de los datos de la radio, pero entrega sugerencias para cada persona. Para saber quién está por dejar de donar hay que entrenar un modelo con estos registros.',
            en: 'The station’s records go in, and a list of people must come out. None of the eight services does that. Personalize learns from the station’s data too, but it gives suggestions for each person. To know who is about to stop, someone has to train a model on these records.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Amazon SageMaker AI es el servicio administrado para crear modelos, entrenarlos y ponerlos en uso.[^what-is-sagemaker-ai] En la radio nadie programa, así que Efua usa SageMaker Canvas, una de las herramientas del servicio, en la que no hace falta escribir código. Ahí importa sus datos, crea el modelo, revisa cuánto acierta y pide las predicciones. Dos de los usos que AWS menciona le sirven a la radio: predecir qué clientes se irán y hacer pronósticos.[^sagemaker-canvas]',
            en: 'Amazon SageMaker AI is the managed service for building models, training them and putting them to use.[^what-is-sagemaker-ai] Nobody at the station writes code, so Efua uses SageMaker Canvas, one of the service’s tools, which doesn’t need any. There she imports her data, builds the model, checks how well it does and asks for predictions. Two of the uses AWS gives for it would help the station: predicting which customers will leave, and forecasting.[^sagemaker-canvas]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hay una tercera opción. Amazon Bedrock da acceso a modelos fundacionales (foundation models), entrenados con una enorme cantidad de datos variados, que sirven para muchas tareas.[^what-is-bedrock] Con uno de ellos, Efua podría redactar el mensaje para esos donantes. De las tres, SageMaker AI es la que le deja decidir más sobre el modelo.[^choosing-ml-service][^bedrock-or-sagemaker] A cambio, le toca a usted reunir los datos, entrenarlo y revisar cuánto acierta.',
            en: 'There is a third option. Amazon Bedrock gives access to foundation models (modelos fundacionales), which were trained on an enormous amount of varied data and can do many tasks.[^what-is-bedrock] With one of them, Efua could draft the message to those donors. Of the three, SageMaker AI gives you the most control over the model.[^choosing-ml-service][^bedrock-or-sagemaker] In return, it is up to you to gather the data, train the model and check how often it is right.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Cuánto decide usted en cada opción',
            en: 'How much you decide in each option',
          },
          columns: [
            { es: 'Opción', en: 'Option' },
            { es: 'Qué decide usted', en: 'What you decide' },
            { es: 'Úselo cuando', en: 'Use it when' },
          ],
          rows: [
            [
              { es: 'Un servicio listo', en: 'A ready-made service' },
              {
                es: 'Qué le envía y algunas opciones',
                en: 'What you send it, and a few options',
              },
              {
                es: 'La tarea es común a muchas organizaciones',
                en: 'Many organizations have the same task',
              },
            ],
            [
              { es: 'Amazon Bedrock', en: 'Amazon Bedrock' },
              {
                es: 'Qué modelo usa y qué instrucciones le da',
                en: 'Which model you use and what you tell it',
              },
              {
                es: 'Quiere que un modelo redacte, resuma o converse',
                en: 'You want a model to write, summarize or chat',
              },
            ],
            [
              { es: 'Amazon SageMaker AI', en: 'Amazon SageMaker AI' },
              {
                es: 'Los datos, el modelo y cómo se entrena',
                en: 'The data, the model and how it is trained',
              },
              {
                es: 'La pregunta es propia de su organización y usted tiene datos para responderla',
                en: 'The question is specific to your organization and you have the data to answer it',
              },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'SageMaker cambió de nombre',
            en: 'SageMaker changed its name',
          },
          body: {
            es: 'El 3 de diciembre de 2024, Amazon SageMaker pasó a llamarse Amazon SageMaker AI. «Amazon SageMaker» es hoy el nombre de una plataforma más amplia que lo incluye.[^what-is-sagemaker-ai] La lista de servicios del examen usa el nombre nuevo, y ahí están también los ocho servicios listos de esta lección.[^aif-c01-in-scope-services]',
            en: 'On December 3, 2024, Amazon SageMaker was renamed Amazon SageMaker AI. “Amazon SageMaker” is now the name of a broader platform that includes it.[^what-is-sagemaker-ai] The exam’s list of services uses the new name, and the eight ready-made ones in this lesson are on it too.[^aif-c01-in-scope-services]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-wind-turbines',
            type: 'single',
            objective: 'ready-or-own',
            prompt: {
              es: 'Un parque eólico tiene tres años de registros de sus turbinas y quiere saber cuáles van a fallar este mes. Nadie en el equipo programa. ¿Qué le conviene usar?',
              en: 'A wind farm has three years of records on its turbines and wants to know which ones will break down this month. Nobody on the team writes code. What should it use?',
            },
            options: [
              {
                id: 'canvas',
                text: {
                  es: 'SageMaker Canvas, con los registros de sus turbinas',
                  en: 'SageMaker Canvas, with the records of its turbines',
                },
                correct: true,
                why: {
                  es: 'La respuesta depende de datos que solo tiene el parque. Canvas entrena un modelo con ellos y no pide programar.',
                  en: 'The answer depends on data only the wind farm has. Canvas trains a model on it, and no one has to write code.',
                },
              },
              {
                id: 'comprehend',
                text: {
                  es: 'Amazon Comprehend, para buscar averías en los registros',
                  en: 'Amazon Comprehend, to look for breakdowns in the records',
                },
                correct: false,
                why: {
                  es: 'Comprehend encontraría nombres o frases clave en lo que escribieron los técnicos. Eso no dice qué turbina va a fallar.',
                  en: 'Comprehend would find names or key phrases in what the technicians wrote. That doesn’t predict which turbine will fail.',
                },
              },
              {
                id: 'personalize',
                text: {
                  es: 'Amazon Personalize, para recomendar qué turbina revisar',
                  en: 'Amazon Personalize, to recommend which turbine to check',
                },
                correct: false,
                why: {
                  es: 'Personalize aprende qué ofrecerle a cada persona según lo que la gente hizo antes. Una turbina no elige entre productos.',
                  en: 'Personalize learns what to offer each person from what people did before. A turbine doesn’t choose between products.',
                },
              },
              {
                id: 'bedrock',
                text: {
                  es: 'Amazon Bedrock, con un modelo que ya hace muchas tareas',
                  en: 'Amazon Bedrock, with a model that already does many tasks',
                },
                correct: false,
                why: {
                  es: 'Ese modelo podría redactar el aviso para el técnico. Cuando los datos tienen una forma fija y hay una sola pregunta, como aquí, AWS sugiere un modelo tradicional.[^responsible-ai-type-of-ai]',
                  en: 'That model could write the note to the technician. When the data has a fixed shape and there is a single question, as here, AWS suggests a traditional model.[^responsible-ai-type-of-ai]',
                },
              },
            ],
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Efua buscó un servicio listo para cada trabajo y dejó el modelo propio para lo que ninguno sabía hacer. Antes de emitir la entrevista en francés, una voluntaria que habla el idioma la escucha completa, porque una traducción automática puede tener errores. El lunes, la historia del pescador sale al aire en francés. Minutos después suena el teléfono, Lex hace sus dos preguntas y la primera canción del día es para Ama.',
            en: 'Efua looked for a ready-made service for each job and kept a model of her own for what none of them could do. Before the French version goes out, a volunteer who speaks the language listens to all of it, because machine translation can make mistakes. On Monday, the fisherman’s story is on the air in French. A few minutes later the phone rings, Lex asks its two questions, and the first song of the day is for Ama.',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Pregunte qué entra y qué debe salir. Si un servicio no hace todo el trabajo, ponga varios en fila: cada uno recibe lo que entrega el anterior.',
      en: 'Ask what goes in and what must come out. If one service doesn’t do the whole job, put several in a row: each one takes what the one before it gives.',
    },
    {
      es: 'Transcribe convierte voz en texto y Polly convierte texto en voz. Translate cambia el idioma de un texto y no recibe audio.',
      en: 'Transcribe turns speech into text and Polly turns text into speech. Translate changes the language of a text and doesn’t take audio.',
    },
    {
      es: 'Comprehend dice qué hay en un texto: idioma, nombres, frases clave, sentimiento y datos personales. Lex conversa hasta reunir los datos de una tarea.',
      en: 'Comprehend says what is in a text: language, names, key phrases, sentiment and personal data. Lex holds a conversation until it has the details of a task.',
    },
    {
      es: 'Rekognition dice qué aparece en fotos y videos, también si hay caras o contenido inapropiado. Textract extrae lo que dice un documento. Personalize sugiere algo a cada persona según lo que la gente hizo antes.',
      en: 'Rekognition says what photos and video show, including faces and inappropriate content. Textract extracts what a document says. Personalize suggests something to each person from what people did before.',
    },
    {
      es: 'Un pronóstico estima una cantidad futura. La detección de fraude señala lo que se sale de lo normal. Los dos parten de registros anteriores.',
      en: 'Forecasting estimates a future amount. Fraud detection flags what is out of the ordinary. Both start from past records.',
    },
    {
      es: 'Para una tarea común, use un servicio listo. Para una pregunta propia, con datos propios, cree un modelo en SageMaker AI. Con Canvas no hace falta escribir código. Amazon Bedrock da acceso a modelos fundacionales.',
      en: 'For a common task, use a ready-made service. For a question of your own, with your own data, build a model in SageMaker AI. With Canvas you don’t have to write code. Amazon Bedrock gives access to foundation models.',
    },
  ],
  terms: [
    {
      id: 'managed-service',
      term: { es: 'servicio administrado', en: 'managed service' },
      definition: {
        es: 'Servicio en el que AWS se ocupa de los servidores y usted lo usa.',
        en: 'A service in which AWS looks after the servers and you use it.',
      },
    },
    {
      id: 'api',
      term: { es: 'API', en: 'API' },
      definition: {
        es: 'Forma en que un programa le pide algo a otro y recibe la respuesta.',
        en: 'The way one program asks another for something and gets the answer.',
      },
    },
    {
      id: 'speech-recognition',
      term: { es: 'reconocimiento de voz', en: 'speech recognition' },
      definition: {
        es: 'Convertir en texto lo que alguien dice. Es lo que hace Amazon Transcribe.',
        en: 'Turning what someone says into text. It is what Amazon Transcribe does.',
      },
    },
    {
      id: 'speech-synthesis',
      term: { es: 'síntesis de voz', en: 'speech synthesis' },
      definition: {
        es: 'Convertir un texto en voz. Es lo que hace Amazon Polly.',
        en: 'Turning text into a voice. It is what Amazon Polly does.',
      },
    },
    {
      id: 'sentiment-analysis',
      term: { es: 'análisis de sentimiento', en: 'sentiment analysis' },
      definition: {
        es: 'Averiguar si un texto es positivo, negativo, neutral o mixto.',
        en: 'Finding out whether a text is positive, negative, neutral or mixed.',
      },
    },
    {
      id: 'intent',
      term: { es: 'intención', en: 'intent' },
      definition: {
        es: 'Lo que una persona quiere lograr cuando habla con un asistente, como pedir una canción o cambiar una cita.',
        en: 'What a person wants to get done when they talk to an assistant, such as requesting a song or moving an appointment.',
      },
    },
    {
      id: 'recommendation-system',
      term: { es: 'sistema de recomendación', en: 'recommendation system' },
      definition: {
        es: 'Sistema que le sugiere a cada persona algo que le puede gustar, por ejemplo según lo que hicieron antes ella y otras personas.',
        en: 'A system that suggests something each person might like, for example based on what they and other people did before.',
      },
    },
    {
      id: 'forecasting',
      term: { es: 'pronóstico', en: 'forecasting' },
      definition: {
        es: 'Estimación de una cantidad futura, como las ventas de la próxima semana, a partir de datos del pasado.',
        en: 'Estimating a future amount, such as next week’s sales, from past data.',
      },
    },
    {
      id: 'fraud-detection',
      term: { es: 'detección de fraude', en: 'fraud detection' },
      definition: {
        es: 'Señalar operaciones que se salen de lo normal para que alguien las revise.',
        en: 'Flagging transactions that are out of the ordinary so that someone can look into them.',
      },
    },
    {
      id: 'knowledge-base',
      term: { es: 'base de conocimientos', en: 'knowledge base' },
      definition: {
        es: 'Conjunto de documentos propios en el que un asistente busca antes de responder.',
        en: 'A collection of your own documents that an assistant searches before it answers.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-cooking-subtitles',
      type: 'single',
      objective: 'match-service',
      prompt: {
        es: 'Quique graba clases de cocina en video y quiere ponerles subtítulos en el mismo idioma en que habla. ¿Qué servicio pone por escrito lo que él dice?',
        en: 'Quique records cooking classes on video and wants subtitles in the same language he speaks. Which service puts what he says in writing?',
      },
      hint: {
        es: 'Entra la voz de Quique. Piense en qué debe salir.',
        en: 'Quique’s voice goes in. Think about what must come out.',
      },
      options: [
        {
          id: 'transcribe',
          text: { es: 'Amazon Transcribe', en: 'Amazon Transcribe' },
          correct: true,
          why: {
            es: 'Recibe el audio y entrega el texto. Si algún día Quique quiere subtítulos en otro idioma, puede agregar Translate después.',
            en: 'It takes the audio and returns the text. If Quique ever wants subtitles in another language, he can add Translate after it.',
          },
        },
        {
          id: 'polly',
          text: { es: 'Amazon Polly', en: 'Amazon Polly' },
          correct: false,
          why: {
            es: 'Polly va en sentido contrario. Podría leer en voz alta una receta que Quique ya tenga escrita.',
            en: 'Polly goes the other way. It could read out loud a recipe Quique has already written.',
          },
        },
        {
          id: 'translate',
          text: { es: 'Amazon Translate', en: 'Amazon Translate' },
          correct: false,
          why: {
            es: 'Translate cambia el idioma de un texto. Aquí todavía no hay texto, y el idioma va a ser el mismo.',
            en: 'Translate changes the language of a text. There is no text yet here, and the language stays the same.',
          },
        },
        {
          id: 'rekognition',
          text: { es: 'Amazon Rekognition', en: 'Amazon Rekognition' },
          correct: false,
          why: {
            es: 'Rekognition también recibe videos, pero nombra lo que se ve, como una olla o una mesa. No escribe lo que se oye.',
            en: 'Rekognition takes video too, but it names what can be seen, such as a pot or a table. It doesn’t write down what can be heard.',
          },
        },
      ],
    },
    {
      id: 'practice-scanned-invoices',
      type: 'single',
      objective: 'separate-similar',
      prompt: {
        es: 'Ramona escanea cada día las facturas impresas que llegan a su taller. Quiere pasar el número, la fecha y el total a una tabla sin copiarlos a mano. ¿Qué servicio le conviene?',
        en: 'Every day, Ramona scans the printed invoices that come to her workshop. She wants the number, the date and the total in a table without copying them by hand. Which service should she use?',
      },
      hint: {
        es: 'Las facturas son imágenes. Fíjese en qué quiere sacar Ramona de ellas.',
        en: 'The invoices are images. Notice what Ramona wants to get out of them.',
      },
      options: [
        {
          id: 'textract',
          text: { es: 'Amazon Textract', en: 'Amazon Textract' },
          correct: true,
          why: {
            es: 'Extrae el texto de un documento y relaciona cada dato con su casilla. Las facturas y los recibos están entre los documentos que AWS menciona.[^what-is-textract]',
            en: 'It extracts the text of a document and links each value to its box. Invoices and receipts are among the documents AWS mentions.[^what-is-textract]',
          },
        },
        {
          id: 'rekognition',
          text: { es: 'Amazon Rekognition', en: 'Amazon Rekognition' },
          correct: false,
          why: {
            es: 'Detecta palabras en una foto, como las de un letrero. Un documento con casillas y totales es trabajo de Textract.',
            en: 'It detects words in a photo, such as the ones on a sign. A document with boxes and totals is a job for Textract.',
          },
        },
        {
          id: 'transcribe',
          text: { es: 'Amazon Transcribe', en: 'Amazon Transcribe' },
          correct: false,
          why: {
            es: 'Transcribir una factura suena a copiarla, pero este servicio recibe audio. Le serviría si alguien dictara los datos.',
            en: 'Transcribing an invoice sounds like copying it out, but this service takes audio. It would help if someone dictated the details.',
          },
        },
        {
          id: 'comprehend',
          text: { es: 'Amazon Comprehend', en: 'Amazon Comprehend' },
          correct: false,
          why: {
            es: 'Comprehend dice qué nombres o qué sentimiento hay en un texto. Los datos de cada casilla los extrae Textract.',
            en: 'Comprehend says which names or what sentiment a text has. Textract is the one that extracts the value in each box.',
          },
        },
      ],
    },
    {
      id: 'practice-studio-booking',
      type: 'single',
      objective: 'match-service',
      prompt: {
        es: 'Un estudio de fotografía quiere que sus clientes reserven por chat. El asistente debe preguntar el día, la hora y el tipo de sesión hasta tenerlo todo. ¿Qué servicio sirve para eso?',
        en: 'A photography studio wants customers to book by chat. The assistant has to ask for the day, the time and the kind of session until it has everything. Which service is for that?',
      },
      hint: {
        es: 'Faltan datos, y alguien tiene que preguntarlos.',
        en: 'Some details are missing, and someone has to ask for them.',
      },
      options: [
        {
          id: 'lex',
          text: { es: 'Amazon Lex', en: 'Amazon Lex' },
          correct: true,
          why: {
            es: 'El estudio define la intención, que es reservar una sesión, y los datos que necesita. Lex se encarga de preguntar los que falten.',
            en: 'The studio defines the intent, which is to book a session, and the details it needs. Lex takes care of asking for the missing ones.',
          },
        },
        {
          id: 'comprehend',
          text: { es: 'Amazon Comprehend', en: 'Amazon Comprehend' },
          correct: false,
          why: {
            es: 'Diría en qué idioma está un mensaje o qué nombres trae. No hace preguntas para completar una reserva.',
            en: 'It would say what language a message is in or which names it has. It doesn’t ask questions to complete a booking.',
          },
        },
        {
          id: 'polly',
          text: { es: 'Amazon Polly', en: 'Amazon Polly' },
          correct: false,
          why: {
            es: 'Polly leería en voz alta la confirmación de la cita. No entiende lo que contesta el cliente.',
            en: 'Polly would read the confirmation out loud. It doesn’t understand what the customer replies.',
          },
        },
        {
          id: 'personalize',
          text: { es: 'Amazon Personalize', en: 'Amazon Personalize' },
          correct: false,
          why: {
            es: 'Podría sugerir un tipo de sesión a partir de compras anteriores. Para una reserva hacen falta datos nuevos.',
            en: 'It could suggest a kind of session from past purchases. A booking needs new details.',
          },
        },
      ],
    },
    {
      id: 'practice-loudspeakers',
      type: 'single',
      objective: 'separate-similar',
      prompt: {
        es: 'Sofía trabaja en una terminal de autobuses. Tiene los avisos escritos en español y quiere que los altavoces los digan en inglés. ¿Qué debe usar?',
        en: 'Sofía works at a bus terminal. She has the announcements written in Spanish and wants the loudspeakers to say them in English. What should she use?',
      },
      hint: {
        es: 'Anote en qué forma está el aviso al principio, en el medio y al final.',
        en: 'Write down what form the announcement is in at the start, in the middle and at the end.',
      },
      options: [
        {
          id: 'translate-polly',
          text: {
            es: 'Translate y después Polly',
            en: 'Translate and then Polly',
          },
          correct: true,
          why: {
            es: 'El aviso escrito en español pasa a texto en inglés, y Polly lee ese texto en voz alta.',
            en: 'The written Spanish becomes text in English, and Polly reads that text out loud.',
          },
        },
        {
          id: 'polly-english-voice',
          text: {
            es: 'Solo Polly, con una voz en inglés',
            en: 'Only Polly, with an English voice',
          },
          correct: false,
          why: {
            es: 'Una voz en inglés leería las palabras en español con otro acento. Polly no traduce lo que lee.',
            en: 'An English voice would read the Spanish words with another accent. Polly doesn’t translate what it reads.',
          },
        },
        {
          id: 'polly-translate',
          text: {
            es: 'Polly y después Translate',
            en: 'Polly and then Translate',
          },
          correct: false,
          why: {
            es: 'Si Polly va primero, sale un audio en español, y Translate solo recibe texto.',
            en: 'If Polly goes first, Spanish audio comes out, and Translate only takes text.',
          },
        },
        {
          id: 'transcribe-translate',
          text: {
            es: 'Transcribe y después Translate',
            en: 'Transcribe and then Translate',
          },
          correct: false,
          why: {
            es: 'Transcribe recibe voz, y los avisos ya están escritos. Además, al final quedaría un texto y los altavoces no tendrían nada que decir.',
            en: 'Transcribe takes speech, and the announcements are already written. It would also end in text, so the loudspeakers would have nothing to say.',
          },
        },
      ],
    },
    {
      id: 'practice-two-forecasts',
      type: 'multiple',
      objective: 'recognize-applications',
      prompt: {
        es: 'Una tienda que alquila disfraces anota cinco ideas para usar IA. ¿Qué dos ideas son pronósticos? Elija dos.',
        en: 'A costume rental shop writes down five ideas for using AI. Which two are forecasting? Choose two.',
      },
      hint: {
        es: 'De un pronóstico sale una cantidad que todavía no se conoce.',
        en: 'Forecasting gives you an amount that nobody knows yet.',
      },
      options: [
        {
          id: 'october-rentals',
          text: {
            es: 'Calcular cuántos disfraces alquilará en octubre',
            en: 'Working out how many costumes it will rent out in October',
          },
          correct: true,
          why: {
            es: 'Es una cantidad futura, y los alquileres de otros años sirven para estimarla.',
            en: 'It is a future amount, and the rentals of other years help to estimate it.',
          },
        },
        {
          id: 'fabric-january',
          text: {
            es: 'Estimar cuánta tela hará falta en enero',
            en: 'Estimating how much fabric it will need in January',
          },
          correct: true,
          why: {
            es: 'También es una cantidad futura. Con ella, la tienda sabe cuánto comprar.',
            en: 'This is a future amount too. It tells the shop how much to buy.',
          },
        },
        {
          id: 'suggest-costume',
          text: {
            es: 'Sugerir a cada cliente un disfraz según sus alquileres',
            en: 'Suggesting a costume to each customer from their past rentals',
          },
          correct: false,
          why: {
            es: 'Es un sistema de recomendación. Sale una sugerencia para cada persona.',
            en: 'That is a recommendation system. What comes out is a suggestion for each person.',
          },
        },
        {
          id: 'odd-payments',
          text: {
            es: 'Señalar los pagos en línea que se salen de lo normal',
            en: 'Flagging online payments that are out of the ordinary',
          },
          correct: false,
          why: {
            es: 'Es detección de fraude. Salen los pagos que alguien debe revisar.',
            en: 'That is fraud detection. What comes out is the payments someone should look into.',
          },
        },
        {
          id: 'torn-costumes',
          text: {
            es: 'Reconocer en una foto los disfraces que vuelven rotos',
            en: 'Spotting in a photo the costumes that come back torn',
          },
          correct: false,
          why: {
            es: 'Es visión artificial. El resultado dice qué se ve en una imagen.',
            en: 'That is computer vision. The result says what can be seen in an image.',
          },
        },
      ],
    },
    {
      id: 'practice-plant-pot-reviews',
      type: 'single',
      objective: 'ready-or-own',
      prompt: {
        es: 'Tendai vende macetas en línea y quiere saber si cada reseña es una queja o un elogio. Un amigo le aconseja entrenar un modelo. ¿Qué le conviene probar primero?',
        en: 'Tendai sells plant pots online and wants to know whether each review is a complaint or a compliment. A friend tells him to train a model. What should he try first?',
      },
      hint: {
        es: 'Pregúntese cuántos negocios más necesitan lo mismo.',
        en: 'Ask yourself how many other businesses need the same thing.',
      },
      options: [
        {
          id: 'comprehend',
          text: {
            es: 'Amazon Comprehend, que ya hace análisis de sentimiento',
            en: 'Amazon Comprehend, which already does sentiment analysis',
          },
          correct: true,
          why: {
            es: 'Es una tarea común, y el servicio la hace sin que Tendai reúna ejemplos. Si los resultados no le bastan, todavía puede entrenar un modelo.',
            en: 'It is a common task, and the service does it without Tendai gathering examples. If the results aren’t good enough, he can still train a model.',
          },
        },
        {
          id: 'sagemaker',
          text: {
            es: 'SageMaker AI, porque cada negocio necesita su propio modelo',
            en: 'SageMaker AI, because each business needs a model of its own',
          },
          correct: false,
          why: {
            es: 'Un modelo propio pide datos, tiempo y revisión. Vale la pena cuando ningún servicio listo hace la tarea.',
            en: 'A model of your own takes data, time and checking. It is worth it when no ready-made service does the task.',
          },
        },
        {
          id: 'canvas',
          text: {
            es: 'SageMaker Canvas, para entrenar un modelo sin escribir código',
            en: 'SageMaker Canvas, to train a model without writing any code',
          },
          correct: false,
          why: {
            es: 'Le ahorra el código, pero Tendai igual tendría que reunir reseñas ya clasificadas y entrenar con ellas.',
            en: 'It saves him the code, but Tendai would still have to gather reviews that are already sorted and train on them.',
          },
        },
        {
          id: 'lex',
          text: {
            es: 'Amazon Lex, porque las reseñas las escriben sus clientes',
            en: 'Amazon Lex, because the reviews are written by his customers',
          },
          correct: false,
          why: {
            es: 'Lex conversa para completar una tarea. Una reseña ya está escrita, y solo hay que analizarla.',
            en: 'Lex holds a conversation to complete a task. A review is already written and only needs to be analyzed.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-listen-to-articles',
      type: 'single',
      objective: 'separate-similar',
      prompt: {
        es: 'Una revista digital quiere que sus lectores puedan escuchar los artículos mientras cocinan. ¿Qué servicio debe usar?',
        en: 'A digital magazine wants its readers to be able to listen to the articles while they cook. Which service should it use?',
      },
      options: [
        {
          id: 'polly',
          text: { es: 'Amazon Polly', en: 'Amazon Polly' },
          correct: true,
          why: {
            es: 'Entra el artículo escrito y sale una voz que lo lee. Eso es síntesis de voz.',
            en: 'The written article goes in, and a voice reading it comes out. That is speech synthesis.',
          },
        },
        {
          id: 'transcribe',
          text: { es: 'Amazon Transcribe', en: 'Amazon Transcribe' },
          correct: false,
          why: {
            es: 'Transcribe pone por escrito un audio. Le serviría a la revista para publicar el texto de un pódcast.',
            en: 'Transcribe puts audio in writing. The magazine could use it to publish the text of a podcast.',
          },
        },
        {
          id: 'lex',
          text: { es: 'Amazon Lex', en: 'Amazon Lex' },
          correct: false,
          why: {
            es: 'Lex usa la voz para conversar y reunir datos. Aquí nadie hace preguntas, y solo hay que leer un texto.',
            en: 'Lex uses speech to hold a conversation and collect details. Nobody is asking questions here, and the text only needs reading.',
          },
        },
        {
          id: 'comprehend',
          text: { es: 'Amazon Comprehend', en: 'Amazon Comprehend' },
          correct: false,
          why: {
            es: 'Comprehend analiza el artículo y dice de qué personas o lugares habla. Eso ayuda a clasificarlo, pero Comprehend no lee en voz alta.',
            en: 'Comprehend analyzes the article and says which people or places it is about. That helps to sort it, but Comprehend doesn’t read out loud.',
          },
        },
      ],
    },
    {
      id: 'quiz-pothole-calls',
      type: 'multiple',
      objective: 'match-service',
      prompt: {
        es: 'Un municipio tiene grabadas las llamadas de los vecinos que reportan baches. Quiere una lista de los lugares que mencionan. ¿Qué dos servicios necesita, uno después del otro? Elija dos.',
        en: 'A town has recordings of the calls in which residents report potholes. It wants a list of the places they mention. Which two services does it need, one after the other? Choose two.',
      },
      options: [
        {
          id: 'transcribe',
          text: { es: 'Amazon Transcribe', en: 'Amazon Transcribe' },
          correct: true,
          why: {
            es: 'Las grabaciones son audio. Hay que pasarlas a texto para poder analizarlas.',
            en: 'The recordings are audio. They have to become text before anything can analyze them.',
          },
        },
        {
          id: 'comprehend',
          text: { es: 'Amazon Comprehend', en: 'Amazon Comprehend' },
          correct: true,
          why: {
            es: 'Recibe el texto de las llamadas y encuentra los nombres de personas y lugares que aparecen en él.',
            en: 'It takes the text of the calls and finds the names of people and places in it.',
          },
        },
        {
          id: 'lex',
          text: { es: 'Amazon Lex', en: 'Amazon Lex' },
          correct: false,
          why: {
            es: 'Lex conversa con quien está llamando. Podría atender los próximos reportes, pero estas llamadas ya terminaron.',
            en: 'Lex talks with someone who is calling now. It could take the next reports, but these calls are over.',
          },
        },
        {
          id: 'rekognition',
          text: { es: 'Amazon Rekognition', en: 'Amazon Rekognition' },
          correct: false,
          why: {
            es: 'Trabaja con imágenes y videos. Serviría si los vecinos enviaran fotos de la calle.',
            en: 'It works with images and video. It would help if residents sent photos of the street.',
          },
        },
        {
          id: 'polly',
          text: { es: 'Amazon Polly', en: 'Amazon Polly' },
          correct: false,
          why: {
            es: 'Polly produce voz a partir de un texto. El municipio ya tiene las voces y necesita saber qué dicen.',
            en: 'Polly makes speech from text. The town already has the voices and needs to know what they say.',
          },
        },
      ],
    },
    {
      id: 'quiz-horse-scenes',
      type: 'single',
      objective: 'separate-similar',
      prompt: {
        es: 'Un canal de televisión guarda miles de videos sin clasificar. Necesita las escenas en las que se ve un caballo, aunque nadie lo mencione. ¿Qué servicio le sirve?',
        en: 'A TV channel has thousands of videos that nobody has sorted. It needs the scenes where a horse can be seen, even if nobody mentions it. Which service should it use?',
      },
      options: [
        {
          id: 'rekognition',
          text: { es: 'Amazon Rekognition', en: 'Amazon Rekognition' },
          correct: true,
          why: {
            es: 'Analiza tanto videos como fotos y nombra lo que detecta en ellos. Con esos nombres guardados, el canal puede buscar «caballo».',
            en: 'It analyzes video as well as photos and names what it detects in them. With those names saved, the channel can search for “horse”.',
          },
        },
        {
          id: 'transcribe',
          text: { es: 'Amazon Transcribe', en: 'Amazon Transcribe' },
          correct: false,
          why: {
            es: 'Encontraría las escenas en las que alguien dice «caballo» y se perdería todas las demás.',
            en: 'It would find the scenes where someone says “horse” and miss all the others.',
          },
        },
        {
          id: 'textract',
          text: { es: 'Amazon Textract', en: 'Amazon Textract' },
          correct: false,
          why: {
            es: 'Textract extrae lo escrito en un documento, como un guion escaneado. Un caballo no es texto.',
            en: 'Textract extracts what is written in a document, such as a scanned script. A horse isn’t text.',
          },
        },
        {
          id: 'personalize',
          text: { es: 'Amazon Personalize', en: 'Amazon Personalize' },
          correct: false,
          why: {
            es: 'Sugeriría videos a cada espectador según lo que vio antes. No mira qué aparece en la imagen.',
            en: 'It would suggest videos to each viewer from what they watched before. It doesn’t look at what is in the picture.',
          },
        },
      ],
    },
    {
      id: 'quiz-online-bookshop',
      type: 'single',
      objective: 'match-service',
      prompt: {
        es: 'Una librería en línea guarda lo que ha comprado cada cliente. Quiere mostrarle a cada uno tres libros que le puedan gustar. ¿Qué servicio le conviene?',
        en: 'An online bookstore keeps a record of what each customer has bought. It wants to show each of them three books they might like. Which service should it use?',
      },
      options: [
        {
          id: 'personalize',
          text: { es: 'Amazon Personalize', en: 'Amazon Personalize' },
          correct: true,
          why: {
            es: 'Entra lo que cada persona hizo antes y salen sugerencias para ella. Los datos que hacen falta ya existen.',
            en: 'What each person did before goes in, and suggestions for them come out. The data it needs is already there.',
          },
        },
        {
          id: 'comprehend',
          text: { es: 'Amazon Comprehend', en: 'Amazon Comprehend' },
          correct: false,
          why: {
            es: 'Diría si una reseña es positiva o qué autores nombra. No decide qué libro mostrarle a cada cliente.',
            en: 'It would say whether a review is positive or which authors it names. It doesn’t decide which book to show each customer.',
          },
        },
        {
          id: 'rekognition',
          text: { es: 'Amazon Rekognition', en: 'Amazon Rekognition' },
          correct: false,
          why: {
            es: 'Reconocería lo que hay en las portadas. Que dos libros tengan un barco en la portada no dice a quién le van a gustar.',
            en: 'It would recognize what is on the covers. Two books with a ship on the cover may appeal to very different people.',
          },
        },
        {
          id: 'textract',
          text: { es: 'Amazon Textract', en: 'Amazon Textract' },
          correct: false,
          why: {
            es: 'Sacaría el texto de páginas escaneadas. Las compras ya están guardadas como datos, y de ellas sale la sugerencia.',
            en: 'It would get the text out of scanned pages. The purchases are already stored as data, and the suggestion comes from them.',
          },
        },
      ],
    },
    {
      id: 'quiz-ambulance-calls',
      type: 'single',
      objective: 'recognize-applications',
      prompt: {
        es: 'Un servicio de ambulancias quiere saber cuántas llamadas recibirá cada día de la próxima semana. ¿Qué aplicación de la IA es?',
        en: 'An ambulance service wants to know how many calls it will get on each day of next week. Which application of AI is this?',
      },
      options: [
        {
          id: 'forecasting',
          text: { es: 'Pronóstico', en: 'Forecasting' },
          correct: true,
          why: {
            es: 'Debe salir una cantidad futura, y las llamadas de semanas anteriores sirven para estimarla.',
            en: 'What must come out is a future amount, and the calls of past weeks help to estimate it.',
          },
        },
        {
          id: 'fraud-detection',
          text: { es: 'Detección de fraude', en: 'Fraud detection' },
          correct: false,
          why: {
            es: 'Señalaría un cobro extraño para que alguien lo revise. La pregunta es cuántas llamadas habrá.',
            en: 'It would flag a strange charge so that someone can look into it. The question is how many calls there will be.',
          },
        },
        {
          id: 'recommendation-system',
          text: { es: 'Sistema de recomendación', en: 'Recommendation system' },
          correct: false,
          why: {
            es: 'Le sugeriría algo a cada persona, como una serie o un libro. El servicio pide una cantidad para cada día.',
            en: 'It would suggest something to each person, such as a series or a book. The service wants a number for each day.',
          },
        },
        {
          id: 'knowledge-base',
          text: { es: 'Base de conocimientos', en: 'Knowledge base' },
          correct: false,
          why: {
            es: 'Sirve para responder con documentos que ya existen. La cifra de la próxima semana no está escrita en ninguno.',
            en: 'It is for answering from documents that already exist. Next week’s figure isn’t written in any of them.',
          },
        },
      ],
    },
    {
      id: 'quiz-hotel-handbook',
      type: 'single',
      objective: 'recognize-applications',
      prompt: {
        es: 'El personal de un hotel le pregunta a un asistente cuántos días de vacaciones le tocan o qué uniforme debe llevar. El asistente contesta con lo que dice el manual interno. ¿Qué aplicación es?',
        en: 'A hotel’s employees ask an assistant how many vacation days they get or which uniform to wear. The assistant answers from what the staff handbook says. Which application is this?',
      },
      options: [
        {
          id: 'knowledge-base',
          text: { es: 'Base de conocimientos', en: 'Knowledge base' },
          correct: true,
          why: {
            es: 'El asistente busca en un documento del hotel antes de responder. Si el manual cambia, hay que actualizar ese documento.',
            en: 'The assistant searches one of the hotel’s documents before it answers. If the handbook changes, that document has to be updated.',
          },
        },
        {
          id: 'agentic-ai',
          text: { es: 'IA agéntica', en: 'Agentic AI' },
          correct: false,
          why: {
            es: 'Un sistema agéntico recibiría una meta, como armar los turnos del mes, y elegiría los pasos. Aquí solo hay que contestar.',
            en: 'An agentic system would get a goal, such as putting together the month’s shifts, and choose the steps. Here it only has to answer.',
          },
        },
        {
          id: 'sentiment-analysis',
          text: { es: 'Análisis de sentimiento', en: 'Sentiment analysis' },
          correct: false,
          why: {
            es: 'Diría si el personal escribe contento o molesto. No encuentra los días de vacaciones en un manual.',
            en: 'It would say whether the employees sound pleased or annoyed. It doesn’t find vacation days in a handbook.',
          },
        },
        {
          id: 'speech-recognition',
          text: { es: 'Reconocimiento de voz', en: 'Speech recognition' },
          correct: false,
          why: {
            es: 'Serviría para que el personal hiciera la pregunta hablando. La respuesta tiene que salir del manual.',
            en: 'It would let the employees ask the question out loud. The answer still has to come from the handbook.',
          },
        },
      ],
    },
    {
      id: 'quiz-beekeepers',
      type: 'single',
      objective: 'ready-or-own',
      prompt: {
        es: 'Una cooperativa de apicultores tiene cuatro proyectos. ¿Cuál necesita un modelo propio en SageMaker AI?',
        en: 'A beekeepers’ cooperative has four projects. Which one needs a model of its own in SageMaker AI?',
      },
      options: [
        {
          id: 'sick-hives',
          text: {
            es: 'Predecir qué colmenas enfermarán, con seis años de registros',
            en: 'Predicting which hives will get sick, from six years of records',
          },
          correct: true,
          why: {
            es: 'La respuesta está en los datos de sus colmenas. Ningún servicio listo los conoce, y la cooperativa puede entrenar un modelo con ellos en SageMaker AI.',
            en: 'The answer is in the data about their hives. No ready-made service has seen it, and the cooperative can train a model on it in SageMaker AI.',
          },
        },
        {
          id: 'meetings',
          text: {
            es: 'Pasar a texto las grabaciones de las reuniones de cada mes',
            en: 'Turning the recordings of the monthly meetings into text',
          },
          correct: false,
          why: {
            es: 'Es una tarea común a muchas organizaciones. Amazon Transcribe la hace sin entrenar nada.',
            en: 'Many organizations have the same task. Amazon Transcribe does it with no training.',
          },
        },
        {
          id: 'honey-catalog',
          text: {
            es: 'Traducir al portugués el catálogo de mieles para vender en Brasil',
            en: 'Translating the honey catalog into Portuguese to sell it in Brazil',
          },
          correct: false,
          why: {
            es: 'Amazon Translate ya traduce textos como ese. Una persona que hable el idioma puede revisar el resultado antes de imprimirlo.',
            en: 'Amazon Translate already translates texts like that. Someone who speaks the language can check the result before it is printed.',
          },
        },
        {
          id: 'member-forms',
          text: {
            es: 'Sacar los datos de los formularios impresos de cada socio',
            en: 'Getting the details out of the printed form of each member',
          },
          correct: false,
          why: {
            es: 'Amazon Textract extrae los datos de formularios escaneados, sin necesidad de un modelo propio.',
            en: 'Amazon Textract extracts the details from scanned forms, so they don’t need a model of their own.',
          },
        },
      ],
    },
    {
      id: 'quiz-cheese-batches',
      type: 'multiple',
      objective: 'ready-or-own',
      prompt: {
        es: 'Una fábrica de quesos quiere usar SageMaker Canvas para predecir qué lotes saldrán con defectos. ¿Qué dos afirmaciones son correctas? Elija dos.',
        en: 'A cheese factory wants to use SageMaker Canvas to predict which batches will come out with defects. Which two statements are right? Choose two.',
      },
      options: [
        {
          id: 'past-batches',
          text: {
            es: 'Necesita registros de lotes anteriores que digan cómo salieron.',
            en: 'It needs records of past batches that say how they turned out.',
          },
          correct: true,
          why: {
            es: 'El modelo aprende de esos ejemplos. Sin ellos no puede encontrar qué tienen en común los lotes defectuosos.',
            en: 'The model learns from those examples. Without them it can’t find what the faulty batches have in common.',
          },
        },
        {
          id: 'no-code',
          text: {
            es: 'El equipo puede crear el modelo sin escribir código.',
            en: 'The team can build the model without writing code.',
          },
          correct: true,
          why: {
            es: 'Canvas está hecho para eso.[^sagemaker-canvas] El equipo igual tiene que elegir buenos datos y revisar qué tan bien acierta el modelo.',
            en: 'That is what Canvas is for.[^sagemaker-canvas] The team still has to choose good data and check how well the model does.',
          },
        },
        {
          id: 'buy-servers',
          text: {
            es: 'La fábrica tiene que comprar servidores para entrenarlo.',
            en: 'The factory has to buy servers to train it on.',
          },
          correct: false,
          why: {
            es: 'SageMaker AI es un servicio administrado, y Canvas es parte de él. AWS se ocupa de los servidores.',
            en: 'SageMaker AI is a managed service, and Canvas is part of it. AWS looks after the servers.',
          },
        },
        {
          id: 'knows-cheese',
          text: {
            es: 'El modelo llega entrenado con los defectos de la fábrica.',
            en: 'The model arrives trained on the factory’s defects.',
          },
          correct: false,
          why: {
            es: 'Translate y Transcribe llegan entrenados para su tarea. Este modelo aprende de los datos que la fábrica le dé.',
            en: 'Translate and Transcribe arrive trained for their task. This model learns from the data the factory gives it.',
          },
        },
        {
          id: 'no-checking',
          text: {
            es: 'Con suficientes datos, ya no hace falta revisar los lotes.',
            en: 'With enough data, nobody has to check the batches anymore.',
          },
          correct: false,
          why: {
            es: 'Más datos ayudan, pero una predicción puede fallar. Conviene que alguien pruebe un lote señalado antes de tirarlo.',
            en: 'More data helps, but a prediction can be wrong. Someone should test a flagged batch before throwing it out.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-two-questions',
      front: {
        es: '¿Qué dos preguntas ayudan a elegir un servicio de IA?',
        en: 'Which two questions help you choose an AI service?',
      },
      back: {
        es: '¿Qué entra? ¿Qué debe salir? Si un servicio no llega hasta el final, ponga varios en fila.',
        en: 'What goes in? What must come out? If one service doesn’t get you there, put several in a row.',
      },
    },
    {
      id: 'card-transcribe-polly',
      front: {
        es: 'Transcribe y Polly: ¿cuál recibe voz y cuál la entrega?',
        en: 'Transcribe and Polly: which one takes speech and which one gives it?',
      },
      back: {
        es: 'Transcribe recibe voz y entrega texto. Polly recibe texto y entrega voz.',
        en: 'Transcribe takes speech and gives text. Polly takes text and gives speech.',
      },
    },
    {
      id: 'card-translate-audio',
      front: {
        es: '¿Qué hay que hacer para traducir un audio con Amazon Translate?',
        en: 'What do you have to do to translate a recording with Amazon Translate?',
      },
      back: {
        es: 'Pasarlo antes por Amazon Transcribe, porque Translate recibe texto.',
        en: 'Put it through Amazon Transcribe first, because Translate takes text.',
      },
    },
    {
      id: 'card-comprehend',
      front: {
        es: '¿Qué dice Amazon Comprehend sobre un texto?',
        en: 'What does Amazon Comprehend tell you about a text?',
      },
      back: {
        es: 'Su idioma, los nombres que menciona, las frases clave, los datos personales y el sentimiento: positivo, negativo, neutral o mixto.',
        en: 'Its language, the names in it, the key phrases, any personal data and the sentiment: positive, negative, neutral or mixed.',
      },
    },
    {
      id: 'card-lex',
      front: {
        es: '¿Qué hace Amazon Lex cuando reconoce una intención?',
        en: 'What does Amazon Lex do once it recognizes an intent?',
      },
      back: {
        es: 'Pregunta los datos que faltan, por voz o por texto, hasta poder completar la tarea.',
        en: 'It asks for the missing details, by voice or text, until the task can be completed.',
      },
    },
    {
      id: 'card-rekognition-textract',
      front: {
        es: 'Los dos reciben imágenes. ¿Cuándo conviene Rekognition y cuándo Textract?',
        en: 'Both take images. When do you use Rekognition and when Textract?',
      },
      back: {
        es: 'Rekognition, para saber qué aparece en una foto o un video. Textract, para extraer lo que dice un documento.',
        en: 'Rekognition, to find out what a photo or video shows. Textract, to extract what a document says.',
      },
    },
    {
      id: 'card-rekognition-faces',
      front: {
        es: 'Una aplicación tiene que comparar dos caras o detectar fotos inapropiadas. ¿Qué servicio sirve?',
        en: 'An app has to compare two faces or detect inappropriate photos. Which service fits?',
      },
      back: {
        es: 'Amazon Rekognition. Además de objetos y escenas, detecta y compara caras, y señala contenido inapropiado o violento.',
        en: 'Amazon Rekognition. Besides objects and scenes, it detects and compares faces, and flags inappropriate or violent content.',
      },
    },
    {
      id: 'card-forecast-fraud',
      front: {
        es: '¿En qué se diferencian un pronóstico y la detección de fraude?',
        en: 'What is the difference between forecasting and fraud detection?',
      },
      back: {
        es: 'El pronóstico estima una cantidad futura. La detección de fraude señala operaciones que se salen de lo normal.',
        en: 'Forecasting estimates a future amount. Fraud detection flags transactions that are out of the ordinary.',
      },
    },
    {
      id: 'card-own-model',
      front: {
        es: '¿Cuándo conviene un modelo propio en SageMaker AI?',
        en: 'When does a model of your own in SageMaker AI make sense?',
      },
      back: {
        es: 'Cuando ningún servicio listo hace la tarea y usted tiene datos propios con los que entrenarlo.',
        en: 'When no ready-made service does the task and you have data of your own to train it on.',
      },
    },
  ],
}
