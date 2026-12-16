import type { Lesson } from '@/lib/content/schema'

export const RAG_AND_VECTOR_STORES: Lesson = {
  id: 'rag-and-vector-stores',
  title: {
    es: 'RAG busca en sus documentos antes de responder',
    en: 'RAG searches your documents before it answers',
  },
  summary: {
    es: 'El asistente de un club da un horario que ya cambió, porque la búsqueda le entrega el reglamento viejo. Corríjalo siguiendo una pregunta por todo el camino de RAG, de los documentos a la respuesta, y elija entre los servicios de AWS que guardan los vectores.',
    en: 'A club’s assistant gives out a schedule that has since changed, because the search hands it the old rules. Fix it by following one question all the way through RAG, from the documents to the answer, and choose among the AWS services that store the vectors.',
  },
  minutes: 33,
  reviewed: '2026-12-15',
  objectives: [
    {
      id: 'define-rag',
      text: {
        es: 'Explicar qué hace RAG y por qué no cambia el modelo.',
        en: 'Explain what RAG does and why it does not change the model.',
      },
      tasks: ['3.1'],
      sections: ['new-rule-old-answer', 'search-decides'],
    },
    {
      id: 'diagnose-retrieval',
      text: {
        es: 'Reconocer cuándo una mala respuesta viene de la búsqueda: un documento viejo, un fragmento mal cortado o uno que falta.',
        en: 'Recognize when a bad answer comes from the search: an old document, a badly cut chunk or a missing one.',
      },
      tasks: ['3.1'],
      sections: ['search-decides', 'knowledge-bases'],
    },
    {
      id: 'describe-knowledge-bases',
      text: {
        es: 'Describir qué hace Amazon Bedrock Knowledge Bases y en qué trabajos de un negocio conviene usar RAG.',
        en: 'Describe what Amazon Bedrock Knowledge Bases does and which business jobs suit RAG.',
      },
      tasks: ['3.1'],
      sections: ['knowledge-bases', 'good-uses'],
    },
    {
      id: 'choose-vector-store',
      text: {
        es: 'Elegir un servicio de AWS para guardar embeddings según los datos que el equipo ya tiene, cómo necesita buscar y cuánto va a preguntar.',
        en: 'Choose an AWS service to store embeddings from the data a team already has, how it needs to search and how often it will ask.',
      },
      tasks: ['3.1'],
      sections: ['where-vectors-live'],
    },
  ],
  sections: [
    {
      id: 'new-rule-old-answer',
      title: {
        es: 'El modelo no conoce las reglas de su club',
        en: 'The model doesn’t know your club’s rules',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Nelson Portillo administra Los Izotes, un club deportivo de Santa Ana, El Salvador, con 900 socios. Todos los días le preguntan por mensaje a qué hora abre la piscina o cómo se pide el salón. Nelson prueba un asistente de IA y escribe: «¿Hasta qué hora puedo nadar el domingo?». El asistente contesta: «Las piscinas de los clubes suelen cerrar a las 18:00».',
            en: 'Nelson Portillo manages Los Izotes, a sports club in Santa Ana, El Salvador, with 900 members. Every day they message him to ask when the pool opens or how to book the hall. Nelson tries out an AI assistant and types: “How late can I swim on Sunday?” The assistant replies: “Club pools usually close at 18:00.”',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El modelo que redacta la respuesta aprendió de muchísimos textos, pero nunca leyó el reglamento de Los Izotes. Cuando le falta un dato, puede dar una respuesta general, o inventar una y darla con toda seguridad. Esa respuesta inventada se llama alucinación (hallucination).[^what-is-retrieval-augmented-generation] Cambiar de modelo no ayudaría, porque las reglas del club no son públicas y ningún modelo las ha visto.',
            en: 'The model that writes the answer learned from an enormous amount of text, but it never read the rules of Los Izotes. When it lacks a fact, it can give a general answer or confidently make one up, which is called a hallucination (alucinación).[^what-is-retrieval-augmented-generation] Switching models wouldn’t help, because the club’s rules aren’t public and no model has seen them.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El asistente necesita leer los documentos del club antes de contestar. Para eso sirve la [[rag|generación aumentada por recuperación]] (retrieval augmented generation, RAG), un método que busca primero los fragmentos útiles en sus documentos y los agrega al prompt, para que el modelo responda con ellos.[^bedrock-knowledge-base-runtime] El prompt es todo el texto que recibe el modelo en una solicitud.',
            en: 'The assistant needs to read the club’s documents before it answers. That is what [[rag|retrieval augmented generation]] (generación aumentada por recuperación, RAG) is for: a method that first finds the useful chunks in your documents and adds them to the prompt, so the model can answer from them.[^bedrock-knowledge-base-runtime] The prompt is all the text the model receives in one request.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Antes de la primera pregunta hay que preparar los documentos. La [[chunking|fragmentación]] (chunking) los divide en partes más cortas, los fragmentos (chunks). Un modelo de embeddings convierte cada fragmento en un embedding (incrustación), una lista de números hecha para comparar significados. El sistema guarda esas listas, llamadas vectores, en un [[vector-store|almacén de vectores]] (vector store). Después, con cada pregunta ocurren tres cosas:[^bedrock-knowledge-base-runtime]',
            en: 'Before the first question, the documents have to be prepared. [[chunking|Chunking]] (fragmentación) cuts them into shorter parts, the chunks (fragmentos). An embedding model turns each chunk into an embedding (incrustación), a list of numbers made for comparing meanings. The system keeps those lists, called vectors, in a [[vector-store|vector store]] (almacén de vectores). Then three things happen with each question:[^bedrock-knowledge-base-runtime]',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: '**Buscar (retrieval).** El modelo de embeddings convierte la pregunta en un vector, y el sistema elige los fragmentos más parecidos.',
              en: '**Retrieval (buscar).** The embedding model turns the question into a vector, and the system picks the most similar chunks.',
            },
            {
              es: '**Agregar (augmented).** Esos fragmentos entran en el prompt, junto con la pregunta.',
              en: '**Augmented (agregar).** Those chunks go into the prompt, next to the question.',
            },
            {
              es: '**Responder (generation).** El modelo lee el prompt y escribe la respuesta.',
              en: '**Generation (responder).** The model reads the prompt and writes the answer.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'En ese recorrido nadie entrena el modelo.[^bedrock-knowledge-base-runtime] El modelo lee los fragmentos en una solicitud y no los guarda para la siguiente, así que el sistema vuelve a buscar con cada pregunta.',
            en: 'Nobody trains the model along the way.[^bedrock-knowledge-base-runtime] It reads the chunks in one request and doesn’t keep them for the next, so the system searches again with every question.',
          },
        },
      ],
    },
    {
      id: 'search-decides',
      title: {
        es: 'La respuesta sale de los fragmentos que encuentra la búsqueda',
        en: 'The answer comes from the chunks the search finds',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Nelson carga tres documentos: el reglamento de 2023, la guía para familias y un aviso sobre las canchas. Se le olvida uno. En marzo de 2026, la asamblea de socios aprobó que la piscina abra los domingos hasta las 22:00, y el acta sigue en su correo.',
            en: 'Nelson loads three documents: the 2023 rules, the guide for families and a notice about the courts. He forgets one. In March 2026, the members’ assembly voted to keep the pool open until 22:00 on Sundays, and the minutes (the official record of that meeting) are still in his email.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'En el laboratorio, la pregunta del domingo ya está elegida. Avance hasta el último paso y mire qué fragmento llega al prompt. Cargue el acta y vea cómo cambia la respuesta. Después corte los documentos en fragmentos de 1 oración. ¿Qué regla gana ahora? Busque la respuesta correcta con la menor cantidad de oraciones y, antes de salir, pregunte por la bicicleta eléctrica.',
            en: 'In the lab, the Sunday question is already selected. Go to the last step and see which chunk reaches the prompt. Load the minutes and see how the answer changes. Then cut the documents into chunks of 1 sentence. Which rule wins now? Look for the right answer with the fewest sentences and, before you leave, ask about the electric bike.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'rag-path',
            documents: [
              {
                id: 'rules',
                title: {
                  es: 'Reglamento del club, 2023',
                  en: 'Club rules, 2023',
                },
                sentences: [
                  {
                    text: {
                      es: 'La piscina abre de 8:00 a 20:00 todos los días.',
                      en: 'The pool is open from 8:00 to 20:00 every day.',
                    },
                    about: {
                      pool: 3,
                      hours: 3,
                    },
                    fact: 'old-hours',
                  },
                  {
                    text: {
                      es: 'Cada familia puede reservar dos turnos de cancha por semana.',
                      en: 'Each family may book two court slots a week.',
                    },
                    about: {
                      courts: 3,
                      booking: 2,
                    },
                  },
                  {
                    text: {
                      es: 'El salón se pide con diez días de anticipación.',
                      en: 'The hall must be booked ten days in advance.',
                    },
                    about: {
                      hall: 3,
                      booking: 3,
                    },
                    fact: 'ten-days',
                  },
                  {
                    text: {
                      es: 'La música termina a las 22:00.',
                      en: 'Music ends at 22:00.',
                    },
                    about: {
                      music: 3,
                      hours: 2,
                    },
                  },
                ],
              },
              {
                id: 'minutes',
                title: {
                  es: 'Acta de la asamblea, marzo de 2026',
                  en: 'Assembly minutes, March 2026',
                },
                sentences: [
                  {
                    text: {
                      es: 'La asamblea aprobó que la piscina abra los domingos hasta las 22:00.',
                      en: 'The assembly voted to keep the pool open until 22:00 on Sundays.',
                    },
                    about: {
                      pool: 3,
                      hours: 3,
                      sunday: 3,
                    },
                    fact: 'sunday-hours',
                  },
                  {
                    text: {
                      es: 'También aprobó pintar el gimnasio en octubre.',
                      en: 'It also approved painting the gym in October.',
                    },
                    about: {
                      gym: 3,
                    },
                  },
                  {
                    text: {
                      es: 'La cuota no cambia este año.',
                      en: 'The fee does not change this year.',
                    },
                    about: {
                      fee: 3,
                    },
                  },
                ],
                isLate: true,
              },
              {
                id: 'families',
                title: {
                  es: 'Guía para familias',
                  en: 'Guide for families',
                },
                sentences: [
                  {
                    text: {
                      es: 'Los menores de 12 años entran a la piscina con una persona adulta.',
                      en: 'Children under 12 must be with an adult in the pool.',
                    },
                    about: {
                      pool: 2,
                      children: 3,
                    },
                    fact: 'adult',
                  },
                  {
                    text: {
                      es: 'El área de juegos cierra cuando llueve.',
                      en: 'The playground closes when it rains.',
                    },
                    about: {
                      children: 2,
                      rain: 3,
                    },
                  },
                ],
              },
              {
                id: 'courts',
                title: {
                  es: 'Aviso de las canchas',
                  en: 'Notice about the courts',
                },
                sentences: [
                  {
                    text: {
                      es: 'Las canchas reciben mantenimiento el primer lunes del mes, de 9:00 a 11:00.',
                      en: 'The courts get maintenance on the first Monday of the month, from 9:00 to 11:00.',
                    },
                    about: {
                      courts: 3,
                      hours: 1,
                    },
                  },
                ],
              },
            ],
            questions: [
              {
                id: 'sunday',
                text: {
                  es: '¿Hasta qué hora puedo nadar el domingo?',
                  en: 'How late can I swim on Sunday?',
                },
                about: {
                  pool: 3,
                  hours: 3,
                  sunday: 1,
                },
                answers: [
                  {
                    has: ['sunday-hours'],
                    result: 'right',
                    text: {
                      es: 'Los domingos, hasta las 22:00. Lo aprobó la asamblea en marzo de 2026.',
                      en: 'Until 22:00 on Sundays. The assembly approved it in March 2026.',
                    },
                    cites: 'minutes',
                  },
                  {
                    has: ['old-hours'],
                    result: 'outdated',
                    text: {
                      es: 'Hasta las 20:00, como todos los días.',
                      en: 'Until 20:00, the same as every day.',
                    },
                    cites: 'rules',
                  },
                  {
                    has: [],
                    result: 'unknown',
                    text: {
                      es: 'Los documentos que recibí no dan ese horario.',
                      en: 'The documents I received do not give that time.',
                    },
                  },
                ],
              },
              {
                id: 'hall',
                text: {
                  es: '¿Con cuánta anticipación pido el salón?',
                  en: 'How far ahead do I book the hall?',
                },
                about: {
                  hall: 3,
                  booking: 3,
                },
                answers: [
                  {
                    has: ['ten-days'],
                    result: 'right',
                    text: {
                      es: 'Con diez días.',
                      en: 'Ten days ahead.',
                    },
                    cites: 'rules',
                  },
                  {
                    has: [],
                    result: 'unknown',
                    text: {
                      es: 'Los documentos que recibí no lo dicen.',
                      en: 'The documents I received do not say.',
                    },
                  },
                ],
              },
              {
                id: 'daughter',
                text: {
                  es: '¿Mi hija de 10 años puede nadar sola el domingo a las 21:00?',
                  en: 'Can my 10-year-old daughter swim alone on Sunday at 21:00?',
                },
                about: {
                  pool: 3,
                  children: 3,
                  hours: 1,
                  sunday: 1,
                },
                answers: [
                  {
                    has: ['adult', 'sunday-hours'],
                    result: 'right',
                    text: {
                      es: 'La piscina estará abierta, pero a su edad entra con una persona adulta.',
                      en: 'The pool will be open, but at her age she must be with an adult.',
                    },
                    cites: 'families',
                  },
                  {
                    has: ['adult'],
                    result: 'incomplete',
                    text: {
                      es: 'A su edad entra con una persona adulta. No sé si a esa hora está abierta.',
                      en: 'At her age she must be with an adult. I do not know whether it is open then.',
                    },
                    cites: 'families',
                  },
                  {
                    has: [],
                    result: 'unknown',
                    text: {
                      es: 'Los documentos que recibí no lo dicen.',
                      en: 'The documents I received do not say.',
                    },
                  },
                ],
              },
              {
                id: 'bike',
                text: {
                  es: '¿Dónde cargo mi bicicleta eléctrica?',
                  en: 'Where do I charge my electric bike?',
                },
                about: {
                  bikes: 3,
                  booking: 1,
                },
                answers: [
                  {
                    has: [],
                    result: 'unknown',
                    text: {
                      es: 'Los documentos del club no hablan de eso. Pregunte en la administración.',
                      en: 'The club’s documents do not mention it. Please ask the office.',
                    },
                  },
                ],
              },
            ],
            finding: {
              es: 'El modelo fue siempre el mismo. La respuesta cambió con lo que la búsqueda puso delante de él.',
              en: 'The model was the same every time. The answer changed with what the search put in front of it.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Sin el acta, el asistente contestó con el reglamento de 2023: hasta las 20:00. Con el acta cargada y los documentos enteros, acertó. El reglamento habla además de canchas, salón y música, y su similitud con la pregunta fue 0.59, contra 0.72 del acta. Con fragmentos de una oración ganó la regla vieja, con 0.97 contra 0.93. La pregunta menciona el domingo, pero habla sobre todo de la piscina y del horario, igual que esa regla. La similitud no toma en cuenta cuál sigue vigente.',
            en: 'Without the minutes, the assistant answered from the 2023 rules: until 20:00. With the minutes loaded and whole documents, it got it right. The rules also talk about courts, the hall and music, and their similarity with the question was 0.59, against 0.72 for the minutes. With chunks of one sentence the old rule won, with 0.97 against 0.93. The question mentions Sunday, but it is mostly about the pool and its hours, just like that rule. Similarity doesn’t take into account which one is still in force.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Con dos fragmentos de una oración llegaron las dos reglas, y la respuesta usó la del acta, que habla de los domingos. Así el modelo leyó dos oraciones, una menos que con el acta entera, y todo lo que entra en el prompt se paga. Tres decisiones cambian lo que recibe el modelo:',
            en: 'With two chunks of one sentence, both rules arrived, and the answer used the one in the minutes, which is about Sundays. That way the model read two sentences, one fewer than when the minutes went in whole, and everything that goes into the prompt is paid for. Three decisions change what the model receives:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**El tamaño de los fragmentos.** Uno corto trata de una sola cosa, y la búsqueda lo compara con más precisión. Uno largo le da más contexto al modelo, aunque mezcla temas.[^bedrock-chunking]',
              en: '**The size of the chunks.** A short one is about a single thing, and the search compares it more precisely. A long one gives the model more context, though it mixes topics.[^bedrock-chunking]',
            },
            {
              es: '**Lo que se repite entre ellos.** Con [[overlap|superposición]] (overlap), el final de un fragmento aparece otra vez al comienzo del siguiente.[^bedrock-chunking] Así, una idea que quedó en medio del corte puede llegar completa.',
              en: '**What they repeat.** With [[overlap|overlap]] (superposición), the end of one chunk appears again at the start of the next.[^bedrock-chunking] That way, an idea that fell across the cut can still arrive whole.',
            },
            {
              es: '**Cuántos llegan al prompt.** Con uno solo puede faltar un dato: para saber si una niña de 10 años puede nadar el domingo a las 21:00 hacen falta la regla sobre menores y el horario. Con demasiados, la solicitud cuesta más y trae textos que no ayudan.',
              en: '**How many reach the prompt.** With only one, a fact may be missing: to know whether a 10-year-old girl can swim on Sunday at 21:00, you need the rule about children and the schedule. With too many, the request costs more and brings in text that doesn’t help.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'Ningún documento habla de bicicletas. Aun así, la búsqueda entregó lo más parecido que encontró, y el asistente respondió que los documentos no hablan de eso. Pida lo mismo en sus instrucciones: que avise cuando los fragmentos no traen el dato. El modelo del laboratorio siempre avisa, pero uno real a veces inventa. Pruebe el suyo con preguntas que sus documentos no contestan.',
            en: 'No document talks about bikes. The search still handed over the closest thing it found, and the assistant replied that the documents don’t mention it. Ask for the same in your instructions: the assistant should say so when the chunks don’t have the fact. The model in the lab always says so, but a real one sometimes makes the answer up. Test yours with questions your documents don’t answer.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-parking-price',
            type: 'single',
            objective: 'diagnose-retrieval',
            prompt: {
              es: 'César administra un edificio de oficinas. El asistente dice que el estacionamiento de visitas cuesta 2 dólares y cita la circular de 2024. La de 2026, que dice 3 dólares, está cargada y quedó segunda en la búsqueda. Al prompt llega un solo fragmento. ¿Por qué salió mal la respuesta?',
              en: 'César manages an office building. The assistant says visitor parking costs $2 and cites the 2024 notice. The 2026 notice, which says $3, is loaded and came second in the search. Only one chunk reaches the prompt. Why did the answer go wrong?',
            },
            options: [
              {
                id: 'learned-in-training',
                text: {
                  es: 'El modelo aprendió el precio de 2024 cuando lo entrenaron.',
                  en: 'The model learned the 2024 price when it was trained.',
                },
                correct: false,
                why: {
                  es: 'El precio está en las circulares del edificio y el modelo lo recibe en el prompt. La cita muestra cuál leyó.',
                  en: 'The price is in the building’s notices, and the model gets it in the prompt. The citation shows which one it read.',
                },
              },
              {
                id: 'old-notice-arrived',
                text: {
                  es: 'Al modelo le llegó la circular vieja, más parecida a la pregunta.',
                  en: 'The model got the old notice, which was more like the question.',
                },
                correct: true,
                why: {
                  es: 'Con un solo fragmento, el modelo no tenía cómo saber que había otra circular. César puede dejar que lleguen dos, y también quitar la de 2024, para que no compita con la vigente.',
                  en: 'With a single chunk, the model had no way to know there was another notice. César can let two through, and he can also remove the 2024 one so it doesn’t compete with the one in force.',
                },
              },
              {
                id: 'picked-cheaper',
                text: {
                  es: 'El modelo comparó las dos circulares y eligió el precio menor.',
                  en: 'The model compared both notices and chose the lower price.',
                },
                correct: false,
                why: {
                  es: 'Al prompt llegó una sola. El modelo no puede comparar con un texto que no recibió.',
                  en: 'Only one reached the prompt. The model can’t compare against a text it never received.',
                },
              },
              {
                id: 'sorted-by-date',
                text: {
                  es: 'La búsqueda ordena las circulares por fecha y empieza por la más antigua.',
                  en: 'The search sorts the notices by date and starts with the oldest.',
                },
                correct: false,
                why: {
                  es: 'El orden sale de la similitud con la pregunta. Aquí ganó la vieja, y con otra pregunta podría ganar la nueva.',
                  en: 'The order comes from how similar each one is to the question. The old one won here, and the new one might win with another question.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'knowledge-bases',
      title: {
        es: 'Amazon Bedrock Knowledge Bases hace ese trabajo por usted',
        en: 'Amazon Bedrock Knowledge Bases does this work for you',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Nelson no programó nada de lo que usted vio en el laboratorio. Usa [[bedrock-knowledge-bases|Amazon Bedrock Knowledge Bases]], que corta los documentos, guarda sus vectores, busca en ellos con cada pregunta y agrega al prompt lo que encuentra.[^bedrock-knowledge-base-runtime] Una base de conocimientos (knowledge base) es el conjunto de documentos propios en el que un asistente busca antes de responder.',
            en: 'Nelson didn’t program any of what you saw in the lab. He uses [[bedrock-knowledge-bases|Amazon Bedrock Knowledge Bases]], which cuts up the documents, stores their vectors, searches them with each question and adds what it finds to the prompt.[^bedrock-knowledge-base-runtime] A knowledge base (base de conocimientos) is the collection of your own documents that an assistant searches before it answers.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Hay dos tipos de base.[^bedrock-managed-knowledge-base] Nelson eligió la administrada, porque en el club nadie se ocupa de servidores.',
            en: 'There are two types of knowledge base.[^bedrock-managed-knowledge-base] Nelson chose the managed one, because the club has nobody to run servers.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los dos tipos de base de conocimientos, el 15 de diciembre de 2026',
            en: 'The two types of knowledge base, as of December 15, 2026',
          },
          columns: [
            { es: 'Qué cambia', en: 'What differs' },
            { es: 'Administrada (managed)', en: 'Managed (administrada)' },
            {
              es: 'Administrada por el cliente (customer-managed)',
              en: 'Customer-managed (administrada por el cliente)',
            },
          ],
          rows: [
            [
              { es: 'Almacén de vectores', en: 'Vector store' },
              {
                es: 'Amazon Bedrock lo pone y lo mantiene',
                en: 'Amazon Bedrock provides and maintains it',
              },
              {
                es: 'Usted lo elige y lo mantiene',
                en: 'You choose and maintain it',
              },
            ],
            [
              { es: 'Modelo de embeddings', en: 'Embedding model' },
              {
                es: 'Trae uno, y usted puede poner otro',
                en: 'Comes with one, and you can use another',
              },
              { es: 'Usted elige uno', en: 'You choose one' },
            ],
            [
              { es: 'Le conviene si', en: 'It suits you if' },
              {
                es: 'Quiere empezar sin administrar servidores',
                en: 'You want to start without running servers',
              },
              {
                es: 'Necesita un almacén en particular',
                en: 'You need a particular store',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La respuesta puede traer una [[citation|cita de la fuente]] (source citation), que señala el fragmento del que salió.[^bedrock-knowledge-bases] Así encontró Nelson el error: «Hasta las 20:00» citaba el reglamento de 2023. La cita le dice dónde mirar, y una persona tiene que comprobar si ese documento sigue vigente.',
            en: 'The answer can come with a [[citation|source citation]] (cita de la fuente), which points to the chunk it came from.[^bedrock-knowledge-bases] That is how Nelson found the mistake: “Until 20:00” cited the 2023 rules. The citation tells you where to look, and a person has to check whether that document is still in force.',
          },
        },
        {
          kind: 'callout',
          tone: 'careful',
          title: {
            es: 'Cambiar el archivo no basta',
            en: 'Changing the file isn’t enough',
          },
          body: {
            es: 'Cuando usted agrega, cambia o borra un documento, la base sigue con lo que leyó la última vez. Para que procese los cambios hay que [[sync|sincronizar]] (sync).[^bedrock-knowledge-base-sync] Una base administrada por Amazon Bedrock puede hacerlo sola cada día, semana o mes, si usted lo programa.[^bedrock-managed-knowledge-base-sync] RAG no cambia el modelo. Para corregir una respuesta, corrija el documento y vuelva a sincronizar.[^bedrock-knowledge-base-data][^bedrock-knowledge-base-sync]',
            en: 'When you add, change or delete a document, the knowledge base keeps working with what it read last time. To make it process the changes you have to [[sync|sync]] (sincronizar).[^bedrock-knowledge-base-sync] A knowledge base managed by Amazon Bedrock can do it by itself every day, week or month, if you schedule it.[^bedrock-managed-knowledge-base-sync] RAG does not change the model. To correct an answer, correct the document and sync again.[^bedrock-knowledge-base-data][^bedrock-knowledge-base-sync]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Nelson carga el acta y sincroniza. Ahora la base tiene dos horarios para el domingo, y usted ya vio que el viejo puede ganar. Por eso corrige también el reglamento, que pasa a decir «los domingos, hasta las 22:00», y sincroniza otra vez. Esa noche un socio hace la pregunta de siempre y lee: «Los domingos, hasta las 22:00».',
            en: 'Nelson loads the minutes and syncs. Now the knowledge base has two schedules for Sunday, and you have seen that the old one can win. So he corrects the rules as well, which now say “until 22:00 on Sundays”, and syncs again. That night a member asks the usual question and reads: “Until 22:00 on Sundays.”',
          },
        },
      ],
    },
    {
      id: 'good-uses',
      title: {
        es: 'RAG conviene cuando los datos cambian y hay que mostrar la fuente',
        en: 'RAG suits data that changes and answers that must show their source',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En Los Izotes la respuesta ya estaba escrita, las reglas cambian de vez en cuando y un socio puede pedir la fuente. Con RAG, además, dar datos nuevos cuesta menos que entrenar el modelo otra vez.[^what-is-retrieval-augmented-generation] En otros negocios aparecen preguntas parecidas:[^rag-use-cases]',
            en: 'At Los Izotes the answer was already written down, the rules change now and then, and a member may ask for the source. With RAG, giving the model new facts also costs less than training it again.[^what-is-retrieval-augmented-generation] Similar questions come up in other businesses:[^rag-use-cases]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Atención al cliente.** Una tienda contesta con su política de devoluciones vigente.',
              en: '**Customer service.** A store answers from its current returns policy.',
            },
            {
              es: '**Búsqueda interna.** Una operaria pregunta con sus palabras cómo detener una máquina y recibe el procedimiento de la fábrica.',
              en: '**Internal search.** An operator asks in her own words how to stop a machine and gets the factory’s procedure.',
            },
            {
              es: '**Ventas.** Un asistente recomienda productos con los datos del catálogo.',
              en: '**Sales.** An assistant recommends products using the facts in the catalog.',
            },
            {
              es: '**Salud y derecho.** El asistente encuentra la guía clínica o la cláusula de un contrato, y decide el profesional que conoce el caso.',
              en: '**Health and law.** The assistant finds the clinical guideline or the clause in a contract, and the professional who knows the case decides.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'RAG no conviene para resumir un documento entero, porque al modelo le llegan unos fragmentos y no el resto.[^rag-vs-fine-tuning] La ventana de contexto (context window) es la cantidad máxima de tokens que el modelo puede tener en cuenta a la vez. Si el documento y el resumen caben en ella, envíe el documento completo.',
            en: 'RAG doesn’t do well at summarizing a whole document, because the model gets a few chunks and not the rest.[^rag-vs-fine-tuning] The context window (ventana de contexto) is the most tokens the model can take into account at one time. If the document and the summary both fit in it, send the whole document.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Tampoco sirven unos fragmentos para sumar lo que pagaron los 900 socios, porque la suma necesita todas las filas de la tabla. Amazon Bedrock Knowledge Bases puede convertir la pregunta en una consulta en SQL, el lenguaje con el que se consultan muchas bases de datos, y responder con el resultado. Para eso, la tabla tiene que estar en un servicio compatible, como Amazon Redshift.[^bedrock-knowledge-base-data]',
            en: 'A few chunks won’t help you add up what the 900 members paid either, because the total needs every row of the table. Amazon Bedrock Knowledge Bases can turn the question into a query in SQL, the language used to query many databases, and answer from the result. For that, the table has to be in a supported service, such as Amazon Redshift.[^bedrock-knowledge-base-data]',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-four-teams',
            type: 'single',
            objective: 'describe-knowledge-bases',
            prompt: {
              es: 'Cuatro equipos quieren un asistente. ¿A cuál le conviene más usar RAG?',
              en: 'Four teams want an assistant. Which one has the job that suits RAG best?',
            },
            options: [
              {
                id: 'novel-summaries',
                text: {
                  es: 'Una editorial quiere un resumen completo de cada novela de 400 páginas que recibe.',
                  en: 'A publisher wants a full summary of every 400-page novel it receives.',
                },
                correct: false,
                why: {
                  es: 'RAG entregaría unos fragmentos y el resumen perdería el resto de la trama. Aquí el modelo tiene que leer la novela entera, de una vez o por partes.',
                  en: 'RAG would hand over a few chunks, and the summary would lose the rest of the plot. Here the model has to read the whole novel, at once or in parts.',
                },
              },
              {
                id: 'power-procedures',
                text: {
                  es: 'Una compañía eléctrica contesta dudas de sus técnicos con 300 procedimientos que revisa cada mes.',
                  en: 'A power company answers its technicians’ questions from 300 procedures it revises every month.',
                },
                correct: true,
                why: {
                  es: 'La respuesta está escrita y cambia a menudo. Cuando la compañía corrige un procedimiento, lo sincroniza, y la cita le permite al técnico comprobarlo.',
                  en: 'The answer is written down and changes often. When the company corrects a procedure it syncs it, and the citation lets the technician check it.',
                },
              },
              {
                id: 'saturday-visits',
                text: {
                  es: 'Una cadena de gimnasios quiere saber cuántas visitas registró en cada sede el sábado pasado.',
                  en: 'A chain of gyms wants to know how many visits each of its branches recorded last Saturday.',
                },
                correct: false,
                why: {
                  es: 'Ese número sale de contar todas las filas de una tabla. Una consulta en SQL lo da exacto, y unos fragmentos dejarían visitas fuera.',
                  en: 'That number comes from counting every row of a table. An SQL query gives it exactly, and a few chunks would leave visits out.',
                },
              },
              {
                id: 'juice-names',
                text: {
                  es: 'Una agencia de publicidad quiere veinte nombres originales para un jugo de mango que nadie conoce.',
                  en: 'An advertising agency wants twenty original names for a mango juice that nobody has heard of.',
                },
                correct: false,
                why: {
                  es: 'Ningún documento tiene la respuesta, porque hay que inventarla. Al modelo le basta una buena descripción del jugo en el prompt.',
                  en: 'No document has the answer, because it has to be invented. A good description of the juice in the prompt is enough for the model.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'where-vectors-live',
      title: {
        es: 'Los vectores pueden vivir en la base de datos que ya usa',
        en: 'Vectors can live in the database you already use',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'A Nelson no le tocó decidir dónde guardar los vectores. Sí le toca a quien administra su propia base de conocimientos o arma RAG sin ese servicio. La guía del examen habla de [[vector-database|bases de datos vectoriales]] (vector databases),[^aif-c01-domain-3] que es otro nombre para el almacén de vectores.[^understanding-rag]',
            en: 'Nelson didn’t have to decide where to keep the vectors. You do if you run your own knowledge base or build RAG without that service. The exam guide talks about [[vector-database|vector databases]] (bases de datos vectoriales),[^aif-c01-domain-3] which is another name for a vector store.[^understanding-rag]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Cada tarjeta del laboratorio describe a un equipo que va a guardar vectores. Léala y elija en la bandeja el lugar que corresponde a lo que ese equipo necesita. Todavía no tiene que conocer los servicios de AWS. Le ayudará saber que PostgreSQL es una base de datos de tablas que se consulta con SQL, y que un grafo (graph) guarda relaciones, como quién es dueño de qué.',
            en: 'Each card in the lab describes a team that is going to store vectors. Read it and choose the place in the tray that fits what the team needs. You don’t have to know the AWS services yet. It helps to know that PostgreSQL is a database of tables that you query with SQL, and that a graph (grafo) stores links, such as who owns what.',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'sorting-tray',
            layout: 'columns',
            task: {
              es: 'Busque qué datos ya tiene cada equipo, cómo necesita buscar y cuánto va a preguntar. El servicio aparece después.',
              en: 'Look for the data each team already has, how it needs to search and how often it will ask. The service appears afterward.',
            },
            groups: [
              {
                id: 'fast',
                label: {
                  es: 'Palabras y significado, muy rápido',
                  en: 'Words and meaning, very fast',
                },
              },
              {
                id: 'postgres',
                label: {
                  es: 'El PostgreSQL que ya usan',
                  en: 'The PostgreSQL they already use',
                },
              },
              {
                id: 'links',
                label: {
                  es: 'Relaciones entre cosas',
                  en: 'Links between things',
                },
              },
              {
                id: 'archive',
                label: {
                  es: 'Mucho archivo, pocas preguntas',
                  en: 'A big archive, few questions',
                },
              },
            ],
            cards: [
              {
                id: 'store',
                text: {
                  es: 'Una tienda busca por palabras exactas y por significado, con muchas consultas por segundo',
                  en: 'A store searches by exact words and by meaning, with many queries a second',
                },
                group: 'fast',
                reason: {
                  es: 'Junta las dos búsquedas y responde rápido.',
                  en: 'It joins both kinds of search and answers fast.',
                },
                back: {
                  es: 'Amazon OpenSearch Service',
                  en: 'Amazon OpenSearch Service',
                },
              },
              {
                id: 'clinic',
                text: {
                  es: 'Una clínica ya guarda sus citas en PostgreSQL y quiere los vectores al lado',
                  en: 'A clinic already keeps its appointments in PostgreSQL and wants the vectors next to them',
                },
                group: 'postgres',
                reason: {
                  es: 'La base de datos que ya usan también guarda vectores.',
                  en: 'The database they already use stores vectors too.',
                },
                nearMisses: [
                  {
                    group: 'fast',
                    why: {
                      es: 'Serviría, con un sistema más que mantener y las citas copiadas en él.',
                      en: 'It would work, with one more system to run and the appointments copied into it.',
                    },
                  },
                ],
                back: {
                  es: 'PostgreSQL en Aurora o RDS',
                  en: 'PostgreSQL on Aurora or RDS',
                },
              },
              {
                id: 'insurer',
                text: {
                  es: 'Una aseguradora sigue vínculos entre personas, pólizas y reclamos',
                  en: 'An insurer follows links between people, policies and claims',
                },
                group: 'links',
                reason: {
                  es: 'Los vínculos forman un grafo, y este servicio los recorre.',
                  en: 'The links form a graph, and this service follows them.',
                },
                nearMisses: [
                  {
                    group: 'postgres',
                    why: {
                      es: 'Una tabla guarda los vínculos. Seguir cadenas largas de ellos es el trabajo de un grafo.',
                      en: 'A table can hold the links. Following long chains of them is a job for a graph.',
                    },
                  },
                ],
                back: {
                  es: 'Amazon Neptune Analytics',
                  en: 'Amazon Neptune Analytics',
                },
              },
              {
                id: 'archive',
                text: {
                  es: 'Un archivo tiene millones de documentos viejos y recibe pocas preguntas al día',
                  en: 'An archive has millions of old documents and gets a few questions a day',
                },
                group: 'archive',
                reason: {
                  es: 'Mucho volumen y pocas consultas: conviene pagar poco por guardar.',
                  en: 'A lot of data and few queries: paying little for storage makes sense.',
                },
                nearMisses: [
                  {
                    group: 'fast',
                    why: {
                      es: 'Serviría, pero mantendría listo un motor rápido para pocas preguntas.',
                      en: 'It would work, but it would keep a fast engine ready for a few questions.',
                    },
                  },
                ],
                back: {
                  es: 'Amazon S3 Vectors',
                  en: 'Amazon S3 Vectors',
                },
              },
              {
                id: 'prices',
                text: {
                  es: 'Un equipo une en SQL la tabla de precios con las descripciones más parecidas',
                  en: 'A team joins the price table with the nearest descriptions in SQL',
                },
                group: 'postgres',
                reason: {
                  es: 'La consulta mezcla tablas y vectores en el mismo lugar.',
                  en: 'The query mixes tables and vectors in the same place.',
                },
                back: {
                  es: 'PostgreSQL en Aurora o RDS',
                  en: 'PostgreSQL on Aurora or RDS',
                },
              },
              {
                id: 'newsroom',
                text: {
                  es: 'Una redacción busca cientos de veces por segundo, por fecha, palabras y significado, con lectores esperando',
                  en: 'A newsroom searches hundreds of times a second, by date, words and meaning, while readers wait',
                },
                group: 'fast',
                reason: {
                  es: 'Muchas búsquedas por segundo y poca espera.',
                  en: 'Many searches a second, with a short wait.',
                },
                nearMisses: [
                  {
                    group: 'archive',
                    why: {
                      es: 'También guarda mucho. Con cientos de búsquedas por segundo hace falta un motor siempre listo.',
                      en: 'It stores a lot too. With hundreds of searches a second, it needs an engine that is always ready.',
                    },
                  },
                ],
                back: {
                  es: 'Amazon OpenSearch Service',
                  en: 'Amazon OpenSearch Service',
                },
              },
            ],
            backLabel: {
              es: 'Servicio de AWS que encaja',
              en: 'AWS service that fits',
            },
            finding: {
              es: 'Decidieron los datos que cada equipo ya tenía, cómo necesitaba buscar y cuántas veces iba a preguntar. El nombre del servicio vino al final.',
              en: 'The choice came from the data each team already had, how it needed to search and how often it would ask. The name of the service came last.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Al dorso de dos tarjetas decía «PostgreSQL en Aurora o RDS». Amazon RDS (Relational Database Service) pone en marcha bases de datos relacionales, las que guardan sus datos en tablas, como PostgreSQL o MySQL, y se ocupa de las copias de seguridad y las actualizaciones.[^what-is-rds] Amazon Aurora es la base de datos propia de AWS dentro de RDS, compatible con esas dos.[^what-is-aurora] Si el almacén es para Amazon Bedrock Knowledge Bases, revise antes la lista de los que admite: el 15 de diciembre de 2026 incluía Aurora, con el nombre «Amazon Aurora (RDS)», y no Amazon RDS for PostgreSQL.[^bedrock-knowledge-base-data]',
            en: 'The back of two cards said “PostgreSQL on Aurora or RDS”. Amazon RDS (Relational Database Service) runs relational databases (bases de datos relacionales), the ones that keep their data in tables, such as PostgreSQL or MySQL, and takes care of backups and updates.[^what-is-rds] Amazon Aurora is AWS’s own database within RDS, compatible with both.[^what-is-aurora] If the store is for Amazon Bedrock Knowledge Bases, first check the list of the ones it supports: on December 15, 2026, it included Aurora, under the name “Amazon Aurora (RDS)”, and not Amazon RDS for PostgreSQL.[^bedrock-knowledge-base-data]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Dónde guardar los vectores en AWS[^vector-db-options]',
            en: 'Where to keep the vectors on AWS[^vector-db-options]',
          },
          columns: [
            { es: 'Servicio', en: 'Service' },
            { es: 'Qué hace', en: 'What it does' },
            { es: 'La pista', en: 'The clue' },
          ],
          rows: [
            [
              {
                es: 'Amazon OpenSearch Service',
                en: 'Amazon OpenSearch Service',
              },
              {
                es: 'Busca por palabras exactas y por significado, y responde rápido',
                en: 'Searches by exact words and by meaning, and answers fast',
              },
              {
                es: 'Muchas búsquedas por segundo',
                en: 'Many searches a second',
              },
            ],
            [
              {
                es: 'Amazon Aurora y Amazon RDS, con PostgreSQL',
                en: 'Amazon Aurora and Amazon RDS, with PostgreSQL',
              },
              {
                es: 'Guarda los vectores junto a las tablas, con la extensión pgvector[^rds-postgresql-extensions][^vector-db-options]',
                en: 'Keeps the vectors next to the tables, with the pgvector extension[^rds-postgresql-extensions][^vector-db-options]',
              },
              {
                es: 'Los datos ya están en PostgreSQL',
                en: 'The data is already in PostgreSQL',
              },
            ],
            [
              {
                es: 'Amazon Neptune (Neptune Analytics)',
                en: 'Amazon Neptune (Neptune Analytics)',
              },
              {
                es: 'Sigue las relaciones de un grafo a partir de lo que halló la búsqueda, un método llamado GraphRAG[^knowledge-base-build-graphs]',
                en: 'Follows the links of a graph from what the search found, a method called GraphRAG[^knowledge-base-build-graphs]',
              },
              {
                es: 'Vínculos entre personas, empresas o casos',
                en: 'Links between people, companies or cases',
              },
            ],
            [
              { es: 'Amazon S3 Vectors', en: 'Amazon S3 Vectors' },
              {
                es: 'Guarda muchísimos vectores a bajo costo[^s3-vectors]',
                en: 'Keeps a huge number of vectors at low cost[^s3-vectors]',
              },
              {
                es: 'Un archivo enorme y pocas preguntas',
                en: 'A huge archive and few questions',
              },
            ],
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'La lista de servicios del examen trae otras tres bases de datos que también pueden buscar vectores:[^aif-c01-in-scope-services]',
            en: 'The exam’s list of services has three other databases that can search vectors too:[^aif-c01-in-scope-services]',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Amazon DocumentDB** guarda documentos en JSON, un formato de texto en el que cada dato lleva su nombre, y funciona con programas hechos para MongoDB, otra base de datos.[^documentdb-vector-search][^vector-db-options]',
              en: '**Amazon DocumentDB** stores documents in JSON, a text format in which each piece of data has a name, and works with programs made for MongoDB, another database.[^documentdb-vector-search][^vector-db-options]',
            },
            {
              es: '**Amazon ElastiCache** guarda datos en la memoria para entregarlos rápido.[^what-is-elasticache] Con Valkey, uno de los programas que puede usar por dentro, también busca vectores. Así puede reutilizar una respuesta cuando alguien pregunta lo mismo con otras palabras.[^elasticache-semantic-caching]',
              en: '**Amazon ElastiCache** keeps data in memory to deliver it fast.[^what-is-elasticache] With Valkey, one of the programs it can run on, it searches vectors too. That lets it reuse an answer when someone asks the same thing in other words.[^elasticache-semantic-caching]',
            },
            {
              es: '**Amazon DynamoDB** guarda los datos de una aplicación en tablas, con sus vectores al lado.[^dynamodb-vector-search] También puede enviar esos datos a Amazon OpenSearch Service.[^dynamodb-opensearch-zero-etl]',
              en: '**Amazon DynamoDB** stores an application’s data in tables, with its vectors next to it.[^dynamodb-vector-search] It can also send that data to Amazon OpenSearch Service.[^dynamodb-opensearch-zero-etl]',
            },
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'La guía en español dice «incorporaciones»',
            en: 'The Spanish exam guide says “incorporaciones”',
          },
          body: {
            es: 'Uno de sus objetivos es reconocer los servicios que ayudan a «almacenar las incorporaciones dentro de las bases de datos vectoriales». Son los embeddings de esta lección. Como ejemplos da Amazon OpenSearch Service, Amazon Aurora, Amazon Neptune y Amazon RDS for PostgreSQL.[^aif-c01-domain-3-es]',
            en: 'If you take the exam in Spanish, “incorporaciones” are the embeddings in this lesson. One objective is to recognize the services that help store them in vector databases. The examples it gives are Amazon OpenSearch Service, Amazon Aurora, Amazon Neptune and Amazon RDS for PostgreSQL.[^aif-c01-domain-3-es]',
          },
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'RAG busca los fragmentos útiles en sus documentos, los agrega al prompt, y el modelo responde con ellos.',
      en: 'RAG finds the useful chunks in your documents, adds them to the prompt, and the model answers from them.',
    },
    {
      es: 'RAG no cambia el modelo. Para corregir una respuesta, corrija el documento y vuelva a sincronizar.',
      en: 'RAG does not change the model. To correct an answer, correct the document and sync again.',
    },
    {
      es: 'Cuando una respuesta sale mal, mire primero qué fragmentos llegaron al prompt. Parecido no quiere decir vigente.',
      en: 'When an answer goes wrong, look first at which chunks reached the prompt. Similar does not mean current.',
    },
    {
      es: 'Amazon Bedrock Knowledge Bases corta los documentos, guarda los vectores, busca y puede citar la fuente. A usted le toca mantener los documentos al día.',
      en: 'Amazon Bedrock Knowledge Bases cuts up the documents, stores the vectors, searches and can cite the source. Keeping the documents up to date is your job.',
    },
    {
      es: 'RAG conviene cuando la respuesta está escrita, cambia con el tiempo y hay que mostrar de dónde salió. No es para resumir un documento entero ni para sumar una tabla.',
      en: 'RAG is a good fit when the answer is written down, changes over time and has to show where it came from. It isn’t for summarizing a whole document or adding up a table.',
    },
    {
      es: 'Para guardar vectores: Amazon OpenSearch Service si hay muchas búsquedas por palabras y significado, Amazon Aurora o Amazon RDS si ya usa PostgreSQL, Amazon Neptune si importan las relaciones.',
      en: 'To store vectors: Amazon OpenSearch Service for many searches by words and meaning, Amazon Aurora or Amazon RDS if you already use PostgreSQL, Amazon Neptune if the links matter.',
    },
  ],
  terms: [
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
    {
      id: 'overlap',
      term: { es: 'superposición', en: 'overlap' },
      definition: {
        es: 'Texto que se repite al final de un fragmento y al comienzo del siguiente, para que una idea partida por el corte pueda llegar completa.',
        en: 'Text repeated at the end of one chunk and the start of the next, so an idea split by the cut can still arrive whole.',
      },
    },
    {
      id: 'citation',
      term: { es: 'cita de la fuente', en: 'source citation' },
      definition: {
        es: 'Referencia que acompaña a una respuesta y señala el fragmento y el documento de los que salió.',
        en: 'A reference that comes with an answer and points to the chunk and the document it came from.',
      },
    },
    {
      id: 'sync',
      term: { es: 'sincronización', en: 'sync' },
      definition: {
        es: 'Paso en el que una base de conocimientos procesa los documentos que se agregaron, cambiaron o borraron desde la última vez.',
        en: 'The step in which a knowledge base processes the documents that were added, changed or deleted since the last time.',
      },
    },
    {
      id: 'vector-database',
      term: { es: 'base de datos vectorial', en: 'vector database' },
      definition: {
        es: 'Base de datos que guarda embeddings y busca los más cercanos. La guía del examen llama así al almacén de vectores.',
        en: 'A database that stores embeddings and finds the nearest ones. It is the exam guide’s name for a vector store.',
      },
    },
    {
      id: 'bedrock-knowledge-bases',
      term: {
        es: 'Amazon Bedrock Knowledge Bases',
        en: 'Amazon Bedrock Knowledge Bases',
      },
      definition: {
        es: 'Parte de Amazon Bedrock que prepara sus documentos, busca en ellos con cada pregunta y agrega al prompt lo que encuentra.',
        en: 'The part of Amazon Bedrock that prepares your documents, searches them with each question and adds what it finds to the prompt.',
      },
    },
  ],
  practice: [
    {
      id: 'practice-suitcase',
      type: 'single',
      objective: 'define-rag',
      prompt: {
        es: 'Un pasajero le pregunta al asistente de una aerolínea cuánto puede pesar su maleta. El asistente usa RAG con los 80 documentos de la empresa. ¿Qué recibe el modelo que escribe la respuesta?',
        en: 'A passenger asks an airline’s assistant how much his suitcase can weigh. The assistant uses RAG with the company’s 80 documents. What does the model that writes the answer receive?',
      },
      hint: {
        es: 'Piense en lo que pasa justo antes de que el modelo empiece a escribir.',
        en: 'Think about what happens right before the model starts writing.',
      },
      options: [
        {
          id: 'question-alone',
          text: {
            es: 'La pregunta sola, porque ya aprendió los documentos',
            en: 'The question alone, because it already learned the documents',
          },
          correct: false,
          why: {
            es: 'Cargar documentos no entrena el modelo. Para usar un dato de ellos, tiene que encontrarlo en el prompt.',
            en: 'Loading documents doesn’t train the model. To use a fact from them, it has to find it in the prompt.',
          },
        },
        {
          id: 'question-and-chunks',
          text: {
            es: 'La pregunta y los fragmentos que más se le parecen',
            en: 'The question and the chunks most similar to it',
          },
          correct: true,
          why: {
            es: 'La búsqueda elige unos pocos fragmentos entre los 80 documentos, y el modelo redacta con lo que dicen.',
            en: 'The search picks a few chunks out of the 80 documents, and the model writes from what they say.',
          },
        },
        {
          id: 'question-and-everything',
          text: {
            es: 'La pregunta y los 80 documentos, para que no falte nada',
            en: 'The question and all 80 documents, so nothing is missing',
          },
          correct: false,
          why: {
            es: 'La aerolínea pagaría por leer los 80 documentos en cada pregunta. RAG busca primero para enviar una parte pequeña.',
            en: 'The airline would pay for reading all 80 documents with every question. RAG searches first so it can send a small part.',
          },
        },
        {
          id: 'question-as-vector',
          text: {
            es: 'La pregunta convertida en un vector, sin el texto original',
            en: 'The question turned into a vector, without the original text',
          },
          correct: false,
          why: {
            es: 'El vector de la pregunta sirve para buscar en el almacén. Al modelo que escribe le llega texto.',
            en: 'The question’s vector is used to search the store. The model that writes gets text.',
          },
        },
      ],
    },
    {
      id: 'practice-neighbors',
      type: 'single',
      objective: 'describe-knowledge-bases',
      prompt: {
        es: 'Bárbara preside una asociación de vecinos. Tiene 60 documentos en Google Drive, los actualiza a menudo y no hay nadie que se ocupe de servidores. Quiere un asistente que responda con ellos y cite la fuente. ¿Qué le conviene?',
        en: 'Bárbara chairs a neighborhood association. She has 60 documents in Google Drive, updates them often and has nobody to run servers. She wants an assistant that answers from them and cites the source. What should she use?',
      },
      hint: {
        es: 'Pregúntese quién tendría que mantener cada cosa.',
        en: 'Ask yourself who would have to maintain each thing.',
      },
      options: [
        {
          id: 'customer-managed',
          text: {
            es: 'Una base de conocimientos administrada por la asociación, con su propio almacén',
            en: 'A knowledge base managed by the association, with a vector store of its own',
          },
          correct: false,
          why: {
            es: 'Alguien tendría que elegir ese almacén y mantenerlo, y la asociación no tiene a esa persona. Además, el 15 de diciembre de 2026 este tipo de base no se conectaba a Google Drive.[^bedrock-managed-knowledge-base]',
            en: 'Someone would have to choose that store and maintain it, and the association doesn’t have that person. Also, on December 15, 2026 this type of knowledge base did not connect to Google Drive.[^bedrock-managed-knowledge-base]',
          },
        },
        {
          id: 'trained-model',
          text: {
            es: 'Un modelo entrenado con los 60 documentos, que ya no necesite buscar en ellos',
            en: 'A model trained on the 60 documents, which no longer needs to search them',
          },
          correct: false,
          why: {
            es: 'Cada cambio en un documento pediría entrenar otra vez, y un modelo así no cita la fuente en sus respuestas.[^rag-vs-fine-tuning]',
            en: 'Every change to a document would call for more training, and a model like that doesn’t cite the source in its answers.[^rag-vs-fine-tuning]',
          },
        },
        {
          id: 'bedrock-managed',
          text: {
            es: 'Una base de conocimientos administrada por Amazon Bedrock, conectada a Google Drive',
            en: 'A knowledge base managed by Amazon Bedrock, connected to Google Drive',
          },
          correct: true,
          why: {
            es: 'Amazon Bedrock se ocupa del almacén de vectores, y este tipo de base puede leer de Google Drive.[^bedrock-managed-knowledge-base] A Bárbara le toca mantener al día los documentos y cuidar que se sincronicen.',
            en: 'Amazon Bedrock takes care of the vector store, and this type of knowledge base can read from Google Drive.[^bedrock-managed-knowledge-base] Bárbara still has to keep the documents up to date and make sure they sync.',
          },
        },
        {
          id: 'paste-everything',
          text: {
            es: 'Un prompt con los 60 documentos pegados, que se envía completo en cada pregunta',
            en: 'A prompt with the 60 documents pasted in, sent in full with every question',
          },
          correct: false,
          why: {
            es: 'Pagaría los 60 documentos en cada solicitud, y puede que no quepan en la ventana de contexto.',
            en: 'She would pay for the 60 documents in every request, and they may not fit in the context window.',
          },
        },
      ],
    },
    {
      id: 'practice-red-light',
      type: 'single',
      objective: 'diagnose-retrieval',
      prompt: {
        es: 'Daniela cuida las máquinas de café de una oficina. El manual se cortó en fragmentos sin superposición. Uno termina en «Si la luz roja parpadea tres veces,» y el siguiente empieza con «cierre el agua y llame al técnico». Ella pregunta por la luz roja. Al prompt llega solo el primero, y el asistente contesta que no sabe qué hacer. ¿Qué cambio corrige la causa?',
        en: 'Daniela is in charge of an office’s coffee machines. The manual was cut into chunks with no overlap. One ends with “If the red light blinks three times,” and the next begins with “shut off the water and call the technician”. She asks about the red light. Only the first one reaches the prompt, and the assistant says it doesn’t know what to do. Which change fixes the cause?',
      },
      hint: {
        es: 'Mire dónde quedó cada mitad de la frase.',
        en: 'Look at where each half of the sentence ended up.',
      },
      options: [
        {
          id: 'overlap-sentence',
          text: {
            es: 'Cortar otra vez el manual, con una superposición que abarque la frase',
            en: 'Cutting the manual again, with an overlap that covers the sentence',
          },
          correct: true,
          why: {
            es: 'Al repetirse esa parte, un mismo fragmento tendrá la señal y lo que hay que hacer. También serviría cortar el manual sin partir ninguna oración.',
            en: 'With that part repeated, a single chunk will hold both the signal and what to do about it. Cutting the manual only between sentences would work too.',
          },
        },
        {
          id: 'bigger-model',
          text: {
            es: 'Cambiar el modelo por uno más grande, que entienda mejor los manuales',
            en: 'Switching to a bigger model, which understands manuals better',
          },
          correct: false,
          why: {
            es: 'El modelo recibió media frase y lo dijo. Uno más grande recibiría la misma mitad.',
            en: 'The model received half a sentence and said so. A bigger one would receive the same half.',
          },
        },
        {
          id: 'sync-again',
          text: {
            es: 'Sincronizar otra vez el manual, con los mismos cortes que tiene ahora',
            en: 'Syncing the manual again, with the same cuts it has now',
          },
          correct: false,
          why: {
            es: 'Sincronizar hace falta cuando el documento cambió. Con los mismos cortes, la frase quedaría partida otra vez.',
            en: 'Syncing is needed when the document has changed. With the same cuts, the sentence would be split again.',
          },
        },
        {
          id: 'faster-store',
          text: {
            es: 'Pasar los vectores a otro servicio, que encuentre los fragmentos más rápido',
            en: 'Moving the vectors to another service, which finds the chunks faster',
          },
          correct: false,
          why: {
            es: 'La búsqueda encontró el fragmento que habla de la luz roja. Hacerlo más rápido no le agrega la mitad que le falta.',
            en: 'The search found the chunk about the red light. Finding it faster doesn’t add the missing half.',
          },
        },
      ],
    },
    {
      id: 'practice-spare-parts',
      type: 'single',
      objective: 'choose-vector-store',
      prompt: {
        es: 'Una tienda de repuestos guarda su inventario en tablas de PostgreSQL, en AWS. Quiere que la gente describa la pieza con sus palabras y vea solo las que tienen existencias, un dato de esas tablas. El equipo es pequeño y no quiere mantener otro sistema. ¿Dónde le conviene guardar los vectores?',
        en: 'A spare parts store keeps its inventory in PostgreSQL tables, on AWS. It wants people to describe the part in their own words and see only those in stock, a fact in those tables. The team is small and doesn’t want another system to run. Where should it keep the vectors?',
      },
      hint: {
        es: 'La respuesta necesita dos datos a la vez. ¿Dónde está el segundo?',
        en: 'The answer needs two facts at once. Where is the second one?',
      },
      options: [
        {
          id: 'search-engine',
          text: {
            es: 'En Amazon OpenSearch Service, que busca por palabras y por significado',
            en: 'In Amazon OpenSearch Service, which searches by words and by meaning',
          },
          correct: false,
          why: {
            es: 'Encontraría las piezas, pero sería otro sistema que mantener y habría que copiar allí las existencias.',
            en: 'It would find the parts, but it would be another system to run, and the stock figures would have to be copied there.',
          },
        },
        {
          id: 'graph',
          text: {
            es: 'En Amazon Neptune, que une cada pieza con los vehículos que la usan',
            en: 'In Amazon Neptune, which links each part to the vehicles that use it',
          },
          correct: false,
          why: {
            es: 'Un grafo conviene cuando la pregunta sigue relaciones. Esta tienda busca por significado y mira las existencias.',
            en: 'A graph helps when the question follows links. This store searches by meaning and checks the stock.',
          },
        },
        {
          id: 'vector-archive',
          text: {
            es: 'En Amazon S3 Vectors, que guarda muchos vectores por poco dinero',
            en: 'In Amazon S3 Vectors, which keeps many vectors for little money',
          },
          correct: false,
          why: {
            es: 'El precio de guardar no es lo que preocupa aquí. Las existencias seguirían en PostgreSQL, y habría dos lugares que coordinar.',
            en: 'The price of storage isn’t the worry here. The stock would still be in PostgreSQL, and there would be two places to keep in step.',
          },
        },
        {
          id: 'same-database',
          text: {
            es: 'En Amazon Aurora o Amazon RDS, con la extensión pgvector junto a las tablas',
            en: 'In Amazon Aurora or Amazon RDS, with the pgvector extension next to the tables',
          },
          correct: true,
          why: {
            es: 'Los dos servicios ofrecen PostgreSQL, y con pgvector esa base de datos también guarda y busca vectores.[^vector-db-options] Una sola consulta une el parecido con las existencias.',
            en: 'Both services offer PostgreSQL, and with pgvector that database stores and searches vectors too.[^vector-db-options] A single query joins similarity and stock.',
          },
        },
      ],
    },
    {
      id: 'practice-beach-notice',
      type: 'multiple',
      objective: 'diagnose-retrieval',
      prompt: {
        es: 'El asistente de un municipio dice que la playa está abierta y cita el aviso de enero. El aviso de junio, que la cierra, está en la carpeta desde ayer. ¿Qué dos cosas conviene revisar primero? Elija dos.',
        en: 'A town’s assistant says the beach is open and cites the January notice. The June notice, which closes it, has been in the folder since yesterday. Which two things should be checked first? Choose two.',
      },
      hint: {
        es: 'Siga el aviso de junio: de la carpeta a la base, y de la base al prompt.',
        en: 'Follow the June notice: from the folder to the knowledge base, and from there to the prompt.',
      },
      options: [
        {
          id: 'was-it-synced',
          text: {
            es: 'Si la base se sincronizó después de agregar el aviso de junio',
            en: 'Whether the knowledge base was synced after the June notice was added',
          },
          correct: true,
          why: {
            es: 'Sin sincronizar, el aviso está en la carpeta y la búsqueda no puede encontrarlo.',
            en: 'Without a sync, the notice is in the folder and the search can’t find it.',
          },
        },
        {
          id: 'newer-model',
          text: {
            es: 'Si hay un modelo más nuevo, que ya conozca el cierre de la playa',
            en: 'Whether there is a newer model, which already knows the beach is closed',
          },
          correct: false,
          why: {
            es: 'La respuesta salió del aviso de enero, como muestra la cita. Otro modelo leería el mismo aviso.',
            en: 'The answer came from the January notice, as the citation shows. Another model would read the same notice.',
          },
        },
        {
          id: 'old-one-wins',
          text: {
            es: 'Si el aviso de enero sigue en la base y le gana en similitud al de junio',
            en: 'Whether the January notice is still there and scores higher than the June one',
          },
          correct: true,
          why: {
            es: 'La similitud no mira la fecha. Aunque los dos estén cargados, puede llegar el viejo. Si se quita, ya no compite con el nuevo.',
            en: 'Similarity doesn’t look at the date. Even with both loaded, the old one may be the one that arrives. Once it is removed, it no longer competes with the new one.',
          },
        },
        {
          id: 'training-finished',
          text: {
            es: 'Si el modelo terminó de entrenarse con el aviso que llegó ayer',
            en: 'Whether the model has finished training on the notice that arrived yesterday',
          },
          correct: false,
          why: {
            es: 'RAG no entrena el modelo. El aviso tiene que llegar en el prompt, y para eso la búsqueda tiene que encontrarlo.',
            en: 'RAG doesn’t train the model. The notice has to arrive in the prompt, and for that the search has to find it.',
          },
        },
        {
          id: 'lower-temperature',
          text: {
            es: 'Si la temperatura es tan alta que el modelo cambió el dato del aviso',
            en: 'Whether the temperature is so high that the model changed the notice’s facts',
          },
          correct: false,
          why: {
            es: 'El modelo repitió bien lo que decía el aviso de enero. La temperatura cambia cuánto varían las respuestas y no qué documento se encuentra.',
            en: 'The model correctly repeated what the January notice said. Temperature changes how much answers vary, not which document is found.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-new-writer',
      type: 'single',
      objective: 'define-rag',
      prompt: {
        es: 'Una inmobiliaria usa RAG con sus contratos. Reemplaza el modelo que escribe las respuestas por otro, y deja igual los documentos, la base de conocimientos y el modelo de embeddings. ¿Qué pasa con las preguntas sobre los contratos?',
        en: 'A real estate agency uses RAG with its contracts. It replaces the model that writes the answers with another one, and leaves the documents, the knowledge base and the embedding model as they were. What happens to questions about the contracts?',
      },
      options: [
        {
          id: 'must-train',
          text: {
            es: 'Dejan de funcionar hasta que el modelo nuevo se entrene con los contratos.',
            en: 'They stop working until the new model is trained on the contracts.',
          },
          correct: false,
          why: {
            es: 'El modelo anterior tampoco estaba entrenado con ellos. Los leía en cada solicitud, y el nuevo hará lo mismo.',
            en: 'The earlier model wasn’t trained on them either. It read them in each request, and the new one will do the same.',
          },
        },
        {
          id: 'must-convert',
          text: {
            es: 'Dejan de funcionar hasta que los contratos se conviertan otra vez en vectores.',
            en: 'They stop working until the contracts are turned into vectors again.',
          },
          correct: false,
          why: {
            es: 'Eso hace falta cuando cambia el modelo de embeddings, que produce los vectores. Aquí quedó el mismo.',
            en: 'That is needed when the embedding model changes, because it makes the vectors. Here it is the same one.',
          },
        },
        {
          id: 'still-found',
          text: {
            es: 'Siguen funcionando, porque la búsqueda le entrega los fragmentos al modelo nuevo.',
            en: 'They keep working, because the search hands the chunks to the new model.',
          },
          correct: true,
          why: {
            es: 'Lo que el asistente sabe de los contratos está en la base. El modelo nuevo puede redactar distinto, así que conviene probarlo antes de usarlo.',
            en: 'What the assistant knows about the contracts is in the knowledge base. The new model may word things differently, so it is worth testing before anyone uses it.',
          },
        },
        {
          id: 'passed-on',
          text: {
            es: 'Siguen funcionando, porque el modelo anterior le pasa al nuevo lo que aprendió.',
            en: 'They keep working, because the old model passes on what it learned to the new one.',
          },
          correct: false,
          why: {
            es: 'Los dos modelos no se comunican, y el primero no había aprendido los contratos. Los encuentra la búsqueda.',
            en: 'The two models don’t communicate, and the first one hadn’t learned the contracts. The search is what finds them.',
          },
        },
      ],
    },
    {
      id: 'quiz-amplifier-warranty',
      type: 'single',
      objective: 'define-rag',
      prompt: {
        es: 'Una clienta pregunta al asistente de una tienda de música por la garantía de su amplificador. El asistente usa RAG. ¿Qué parte del trabajo hace el almacén de vectores?',
        en: 'A customer asks a music store’s assistant about the warranty on her amplifier. The assistant uses RAG. Which part of the work does the vector store do?',
      },
      options: [
        {
          id: 'returns-nearest',
          text: {
            es: 'Devuelve los fragmentos más cercanos a la pregunta.',
            en: 'It returns the chunks nearest to the question.',
          },
          correct: true,
          why: {
            es: 'Compara el vector de la pregunta con los que guarda y entrega los fragmentos de los más cercanos.',
            en: 'It compares the question’s vector with the ones it keeps and hands over the chunks of the nearest ones.',
          },
        },
        {
          id: 'writes-answer',
          text: {
            es: 'Redacta la respuesta con los fragmentos que guarda.',
            en: 'It writes the answer from the chunks it keeps.',
          },
          correct: false,
          why: {
            es: 'De eso se ocupa el modelo de lenguaje, cuando recibe los fragmentos en el prompt. El almacén guarda y busca.',
            en: 'The language model does that, once it gets the chunks in the prompt. The store keeps and searches.',
          },
        },
        {
          id: 'makes-vector',
          text: {
            es: 'Convierte la pregunta de la clienta en un vector.',
            en: 'It turns the customer’s question into a vector.',
          },
          correct: false,
          why: {
            es: 'Eso lo hace el modelo de embeddings, el mismo que convirtió los documentos. El almacén recibe el vector ya hecho.',
            en: 'The embedding model does that, the same one that converted the documents. The store gets the finished vector.',
          },
        },
        {
          id: 'checks-validity',
          text: {
            es: 'Comprueba que la garantía citada siga vigente.',
            en: 'It checks that the warranty cited is still in force.',
          },
          correct: false,
          why: {
            es: 'El almacén mide parecido y no sabe si un documento venció. Alguien de la tienda tiene que mantenerlo al día.',
            en: 'The store measures similarity and doesn’t know whether a document has expired. Someone at the shop has to keep it current.',
          },
        },
      ],
    },
    {
      id: 'quiz-piano-third-floor',
      type: 'single',
      objective: 'diagnose-retrieval',
      prompt: {
        es: 'Emilio pregunta al asistente de una empresa de mudanzas cuánto cuesta subir un piano a un tercer piso. Un fragmento tiene el precio del piano y otro, el recargo por piso. Al prompt llega un solo fragmento, y la respuesta deja fuera el recargo. ¿Qué cambio corrige la causa?',
        en: 'Emilio asks a moving company’s assistant what it costs to take a piano up to a third floor. One chunk has the price for the piano and another has the surcharge for each floor. Only one chunk reaches the prompt, and the answer leaves out the surcharge. Which change fixes the cause?',
      },
      options: [
        {
          id: 'smaller-chunks',
          text: {
            es: 'Cortar cada documento en fragmentos más cortos que los de ahora',
            en: 'Cutting each document into shorter chunks than the current ones',
          },
          correct: false,
          why: {
            es: 'El precio y el recargo seguirían separados, y al prompt llegaría todavía menos texto.',
            en: 'The price and the surcharge would still be apart, and even less text would reach the prompt.',
          },
        },
        {
          id: 'more-chunks',
          text: {
            es: 'Dejar que lleguen al prompt más fragmentos por pregunta',
            en: 'Letting more chunks reach the prompt with each question',
          },
          correct: true,
          why: {
            es: 'La respuesta necesita dos fragmentos. Conviene subir la cantidad poco a poco, porque cada uno se paga y algunos no ayudan.',
            en: 'The answer needs two chunks. It is best to raise the number little by little, because each one is paid for and some don’t help.',
          },
        },
        {
          id: 'better-math',
          text: {
            es: 'Elegir un modelo que haga las sumas mejor que el actual',
            en: 'Choosing a model that is better at sums than the current one',
          },
          correct: false,
          why: {
            es: 'El modelo no sumó mal. Nunca recibió el recargo, así que no tenía qué sumar.',
            en: 'The model didn’t add wrongly. It never received the surcharge, so it had nothing to add.',
          },
        },
        {
          id: 'sync-same-files',
          text: {
            es: 'Sincronizar otra vez la base con los mismos documentos',
            en: 'Syncing the knowledge base again with the same documents',
          },
          correct: false,
          why: {
            es: 'Los dos fragmentos ya están en la base. Volver a leer los documentos no cambia cuántos llegan al prompt.',
            en: 'Both chunks are already in the knowledge base. Reading the documents again doesn’t change how many reach the prompt.',
          },
        },
      ],
    },
    {
      id: 'quiz-cat-on-train',
      type: 'multiple',
      objective: 'diagnose-retrieval',
      prompt: {
        es: 'Una pasajera pregunta si puede viajar en tren con su gato. Ningún documento de la empresa habla de animales, y el asistente inventa una regla. ¿Qué dos cambios ayudan? Elija dos.',
        en: 'A passenger asks if she can take her cat on the train. None of the company’s documents mentions animals, and the assistant makes up a rule. Which two changes help? Choose two.',
      },
      options: [
        {
          id: 'shorter-chunks',
          text: {
            es: 'Cortar los documentos actuales en fragmentos más cortos',
            en: 'Cutting the current documents into shorter chunks',
          },
          correct: false,
          why: {
            es: 'El corte decide cómo llega lo que está escrito. Sobre animales no hay nada escrito.',
            en: 'The cut decides how written facts arrive. Nothing has been written about animals.',
          },
        },
        {
          id: 'add-the-rule',
          text: {
            es: 'Agregar un documento con la regla sobre animales y sincronizar',
            en: 'Adding a document with the rule on animals and syncing',
          },
          correct: true,
          why: {
            es: 'La búsqueda solo encuentra lo que está en la base. Con la regla escrita, el modelo tiene con qué responder.',
            en: 'The search can only find what is in the knowledge base. With the rule written down, the model has something to answer from.',
          },
        },
        {
          id: 'more-of-the-same',
          text: {
            es: 'Enviar más fragmentos de los documentos actuales en cada prompt',
            en: 'Sending more chunks of the current documents in each prompt',
          },
          correct: false,
          why: {
            es: 'Llegarían más textos sobre boletos y horarios, y ninguno con la regla que falta.',
            en: 'More text about tickets and timetables would arrive, and none of it would have the missing rule.',
          },
        },
        {
          id: 'say-it-is-missing',
          text: {
            es: 'Pedir en las instrucciones que avise cuando los fragmentos no traen el dato',
            en: 'Asking in the instructions for a warning when the chunks don’t have the fact',
          },
          correct: true,
          why: {
            es: 'Así es más probable que diga «no está en los documentos» en lugar de inventar. Como puede fallar, hay que probarlo.',
            en: 'That makes it more likely to say “it isn’t in the documents” instead of inventing. Since it can fail, it has to be tested.',
          },
        },
        {
          id: 'another-store',
          text: {
            es: 'Pasar los vectores a un servicio que responda más rápido',
            en: 'Moving the vectors to a service that answers faster',
          },
          correct: false,
          why: {
            es: 'La misma búsqueda, más rápida, tampoco encontraría una regla que nadie escribió.',
            en: 'The same search, only faster, still wouldn’t find a rule that nobody wrote.',
          },
        },
      ],
    },
    {
      id: 'quiz-help-center',
      type: 'single',
      objective: 'describe-knowledge-bases',
      prompt: {
        es: 'El centro de ayuda de una empresa de internet va a usar RAG con una base de conocimientos administrada por Amazon Bedrock. ¿Qué trabajo sigue siendo de su equipo?',
        en: 'The help center of an internet company is going to use RAG with a knowledge base managed by Amazon Bedrock. Which job still belongs to its team?',
      },
      options: [
        {
          id: 'run-the-store',
          text: {
            es: 'Instalar y mantener la base de datos donde quedan los vectores',
            en: 'Installing and maintaining the database where the vectors are kept',
          },
          correct: false,
          why: {
            es: 'En este tipo de base, Amazon Bedrock se ocupa del almacén. El equipo tendría que hacerlo en una administrada por el cliente.[^bedrock-managed-knowledge-base]',
            en: 'In this type of knowledge base, Amazon Bedrock takes care of the store. The team would have to do it in a customer-managed one.[^bedrock-managed-knowledge-base]',
          },
        },
        {
          id: 'pick-chunks',
          text: {
            es: 'Elegir a mano los fragmentos que van en el prompt de cada pregunta',
            en: 'Picking by hand the chunks that go into the prompt for each question',
          },
          correct: false,
          why: {
            es: 'La base busca los fragmentos más parecidos cada vez que alguien pregunta. Nadie del equipo interviene.',
            en: 'The knowledge base looks for the most similar chunks each time someone asks. Nobody on the team steps in.',
          },
        },
        {
          id: 'keep-documents',
          text: {
            es: 'Mantener al día los documentos y cuidar que se sincronicen',
            en: 'Keeping the documents up to date and making sure they sync',
          },
          correct: true,
          why: {
            es: 'Amazon Bedrock no sabe si un artículo de ayuda quedó viejo. Si el equipo no lo corrige, el asistente lo repetirá y hasta lo citará.',
            en: 'Amazon Bedrock doesn’t know if a help article is out of date. If the team doesn’t correct it, the assistant will repeat it and even cite it.',
          },
        },
        {
          id: 'train-each-change',
          text: {
            es: 'Entrenar el modelo cada vez que se corrige un artículo de ayuda',
            en: 'Training the model each time a help article is corrected',
          },
          correct: false,
          why: {
            es: 'El modelo lee los artículos en el prompt y queda igual. Para que use la corrección, basta con sincronizar.',
            en: 'The model reads the articles in the prompt and stays the same. A sync is enough for it to use the correction.',
          },
        },
      ],
    },
    {
      id: 'quiz-elevator-jobs',
      type: 'multiple',
      objective: 'describe-knowledge-bases',
      prompt: {
        es: 'Una empresa de ascensores anota cinco trabajos que quiere resolver con IA. ¿En qué dos conviene más usar RAG? Elija dos.',
        en: 'An elevator company writes down five jobs it wants to solve with AI. Which two suit RAG best? Choose two.',
      },
      options: [
        {
          id: 'manual-questions',
          text: {
            es: 'Contestar dudas de los técnicos con los manuales y citar la fuente',
            en: 'Answering technicians’ questions from the manuals and citing the source',
          },
          correct: true,
          why: {
            es: 'La respuesta está en un documento, y el técnico puede abrir la cita antes de tocar el motor.',
            en: 'The answer is in a document, and the technician can open the citation before touching the motor.',
          },
        },
        {
          id: 'overtime-total',
          text: {
            es: 'Calcular las horas extra de marzo con la tabla de turnos de todo el personal',
            en: 'Working out March’s overtime from the table of everyone’s shifts',
          },
          correct: false,
          why: {
            es: 'El total necesita todas las filas. Una consulta en SQL las suma, y unos fragmentos dejarían turnos fuera.',
            en: 'The total needs every row. An SQL query adds them up, and a few chunks would leave shifts out.',
          },
        },
        {
          id: 'contract-clauses',
          text: {
            es: 'Encontrar entre 2,000 contratos un ejemplo de cláusula sobre demoras, para una abogada',
            en: 'Finding an example of a clause on delays among 2,000 contracts, for a lawyer',
          },
          correct: true,
          why: {
            es: 'Es una búsqueda por significado, y bastan los pocos fragmentos que encuentra. La abogada abre la cita, lee la cláusula y decide si le sirve.',
            en: 'It is a search by meaning, and the few chunks it finds are enough. The lawyer opens the citation, reads the clause and decides whether she can use it.',
          },
        },
        {
          id: 'parts-forecast',
          text: {
            es: 'Estimar cuántas piezas se venderán en enero con tres años de ventas',
            en: 'Estimating how many parts will sell in January from three years of sales',
          },
          correct: false,
          why: {
            es: 'Es un pronóstico (forecasting). Un modelo que aprende de los números de ventas lo hace mejor que una búsqueda en documentos.',
            en: 'That is forecasting (pronóstico). A model that learns from the sales figures does it better than a search through documents.',
          },
        },
        {
          id: 'cable-photos',
          text: {
            es: 'Señalar los cables gastados en las fotos que toman los técnicos',
            en: 'Marking worn cables in the photos that the technicians take',
          },
          correct: false,
          why: {
            es: 'Reconocer algo en una imagen es trabajo de la visión artificial (computer vision). No hay un texto que buscar.',
            en: 'Recognizing something in a picture is a job for computer vision (visión artificial). There is no text to search for.',
          },
        },
      ],
    },
    {
      id: 'quiz-job-site',
      type: 'single',
      objective: 'choose-vector-store',
      prompt: {
        es: 'Un sitio de empleo recibe miles de búsquedas por segundo. Unas personas escriben el código exacto de una vacante y otras describen el trabajo que quieren. El equipo empieza de cero, sin una base de datos que conservar. ¿Qué servicio encaja mejor?',
        en: 'A job site gets thousands of searches a second. Some people type the exact code of a vacancy, and others describe the job they want. The team is starting from scratch, with no database to keep. Which service fits best?',
      },
      options: [
        {
          id: 's3-vectors',
          text: {
            es: 'Amazon S3 Vectors',
            en: 'Amazon S3 Vectors',
          },
          correct: false,
          why: {
            es: 'Es ideal cuando se pregunta poco.[^s3-vectors] Aquí hay miles de búsquedas por segundo, con personas esperando.',
            en: 'It is ideal when questions are infrequent.[^s3-vectors] Here there are thousands of searches a second, with people waiting.',
          },
        },
        {
          id: 'opensearch',
          text: {
            es: 'Amazon OpenSearch Service',
            en: 'Amazon OpenSearch Service',
          },
          correct: true,
          why: {
            es: 'Encuentra el código por sus caracteres exactos y el trabajo descrito por su significado, y está hecho para muchas consultas rápidas.[^vector-db-options]',
            en: 'It finds the code by its exact characters and the described job by its meaning, and it is built for many fast queries.[^vector-db-options]',
          },
        },
        {
          id: 'neptune',
          text: {
            es: 'Amazon Neptune',
            en: 'Amazon Neptune',
          },
          correct: false,
          why: {
            es: 'Serviría si la pregunta fuera quién está conectado con quién. Estas personas buscan un código o una descripción.',
            en: 'It would help if the question were who is connected to whom. These people are looking for a code or a description.',
          },
        },
        {
          id: 'rds-postgresql',
          text: {
            es: 'Amazon RDS for PostgreSQL',
            en: 'Amazon RDS for PostgreSQL',
          },
          correct: false,
          why: {
            es: 'Conviene cuando los datos ya están en tablas de PostgreSQL, y este equipo empieza de cero. Para muchas consultas por segundo que unen palabras y significado, AWS recomienda Amazon OpenSearch Service.[^vector-db-options]',
            en: 'It helps when the data is already in PostgreSQL tables, and this team is starting from scratch. For many queries a second that join words and meaning, AWS recommends Amazon OpenSearch Service.[^vector-db-options]',
          },
        },
      ],
    },
    {
      id: 'quiz-shared-owners',
      type: 'single',
      objective: 'choose-vector-store',
      prompt: {
        es: 'Un grupo de periodistas reúne miles de registros públicos. Sus preguntas son como esta: «¿Qué empresas comparten dueño con esta, y quién conecta a esos dueños entre sí?». ¿Qué servicio encaja mejor para guardar los vectores y responderlas?',
        en: 'A group of journalists collects thousands of public records. Their questions are like this one: “Which companies share an owner with this one, and who connects those owners to each other?” Which service fits best to store the vectors and answer them?',
      },
      options: [
        {
          id: 'aurora-tables',
          text: {
            es: 'Amazon Aurora, con una tabla de empresas y otra de dueños',
            en: 'Amazon Aurora, with one table of companies and one of owners',
          },
          correct: false,
          why: {
            es: 'Una tabla guarda los vínculos, pero la pregunta sigue cadenas de ellos, y recorrerlas es el trabajo de un grafo.',
            en: 'A table can hold the links, but the question follows chains of them, and walking through those is a job for a graph.',
          },
        },
        {
          id: 'elasticache-answers',
          text: {
            es: 'Amazon ElastiCache, con las respuestas ya dadas en la memoria',
            en: 'Amazon ElastiCache, with the answers already given in memory',
          },
          correct: false,
          why: {
            es: 'Ahorra trabajo cuando una pregunta se repite. Aquí falta encontrar la respuesta la primera vez.',
            en: 'It saves work when a question is repeated. Here the answer still has to be found the first time.',
          },
        },
        {
          id: 's3-records',
          text: {
            es: 'Amazon S3 Vectors, con todos los registros a bajo costo',
            en: 'Amazon S3 Vectors, with all the records kept at low cost',
          },
          correct: false,
          why: {
            es: 'Encontraría registros parecidos a la pregunta. Para saber quién conecta a quién hay que seguir los vínculos entre ellos.',
            en: 'It would find records similar to the question. To learn who connects whom, the links between them have to be followed.',
          },
        },
        {
          id: 'neptune-graph',
          text: {
            es: 'Amazon Neptune, con un grafo de empresas y dueños',
            en: 'Amazon Neptune, with a graph of companies and owners',
          },
          correct: true,
          why: {
            es: 'Neptune Analytics puede encontrar un registro por su significado y seguir desde ahí las relaciones del grafo.[^vector-db-options]',
            en: 'Neptune Analytics can find a record by its meaning and follow the links of the graph from there.[^vector-db-options]',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-rag',
      front: {
        es: '¿Qué hace RAG antes de que el modelo responda?',
        en: 'What does RAG do before the model answers?',
      },
      back: {
        es: 'Busca los fragmentos útiles en sus documentos y los agrega al prompt.',
        en: 'It finds the useful chunks in your documents and adds them to the prompt.',
      },
    },
    {
      id: 'card-no-training',
      front: {
        es: '¿RAG entrena el modelo con sus documentos?',
        en: 'Does RAG train the model on your documents?',
      },
      back: {
        es: 'No. El modelo los lee en el prompt de cada solicitud y queda igual.',
        en: 'No. The model reads them in the prompt of each request and stays the same.',
      },
    },
    {
      id: 'card-overlap',
      front: {
        es: '¿Para qué sirve la superposición (overlap)?',
        en: 'What is overlap (superposición) for?',
      },
      back: {
        es: 'Repite el final de un fragmento al comienzo del siguiente, para que una idea partida pueda llegar completa.',
        en: 'It repeats the end of one chunk at the start of the next, so a split idea can still arrive whole.',
      },
    },
    {
      id: 'card-old-answer',
      front: {
        es: 'El asistente cita un documento viejo. ¿Qué se revisa?',
        en: 'The assistant cites an old document. What do you check?',
      },
      back: {
        es: 'Si el nuevo ya está sincronizado, y si el viejo sigue en la base y le gana en similitud.',
        en: 'Whether the new one has been synced, and whether the old one is still there and scores higher.',
      },
    },
    {
      id: 'card-citation',
      front: {
        es: '¿Qué le dice la cita de la fuente, y qué no?',
        en: 'What does a source citation tell you, and what does it leave out?',
      },
      back: {
        es: 'De qué fragmento salió la respuesta. No dice si ese documento sigue vigente.',
        en: 'Which chunk the answer came from. It doesn’t say whether that document is still in force.',
      },
    },
    {
      id: 'card-opensearch',
      front: {
        es: 'Muchas búsquedas por segundo, por código exacto y por significado. ¿Qué servicio?',
        en: 'Many searches a second, by exact code and by meaning. Which service?',
      },
      back: {
        es: 'Amazon OpenSearch Service.',
        en: 'Amazon OpenSearch Service.',
      },
    },
    {
      id: 'card-postgresql',
      front: {
        es: 'Sus datos ya están en PostgreSQL. ¿Dónde puede guardar los vectores?',
        en: 'Your data is already in PostgreSQL. Where can you keep the vectors?',
      },
      back: {
        es: 'Al lado de esos datos, en Amazon Aurora o Amazon RDS, con la extensión pgvector.',
        en: 'Next to that data, in Amazon Aurora or Amazon RDS, with the pgvector extension.',
      },
    },
    {
      id: 'card-neptune',
      front: {
        es: 'Hay que seguir relaciones entre personas o empresas. ¿Qué servicio?',
        en: 'You need to follow links between people or companies. Which service?',
      },
      back: {
        es: 'Amazon Neptune. Neptune Analytics une el grafo con la búsqueda de vectores.',
        en: 'Amazon Neptune. Neptune Analytics joins the graph with vector search.',
      },
    },
  ],
}
