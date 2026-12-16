import type { ExamQuestion } from '@/lib/content/schema'

/** Practice exam questions about domain 3 of the guide, applications of foundation models. */
export const FM_APPLICATIONS_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-fishers-recordings',
    type: 'single',
    task: '3.1',
    lesson: 'choosing-a-model',
    prompt: {
      es: 'Un archivo histórico grabó a pescadores mayores en entrevistas de hasta 90 minutos. Quiere enviar cada grabación entera, en una sola solicitud, y recibir un resumen escrito. Puede esperar horas por cada uno. Hay cuatro modelos que resumen con la calidad que pide y, de los que sirvan para su caso, quiere el más barato. ¿Cuál debe elegir?',
      en: 'A historical archive recorded elderly fishermen in interviews of up to 90 minutes. It wants to send each recording whole, in a single request, and get back a written summary. It can wait hours for each summary. Four models summarize as well as it needs, and it wants the cheapest one that suits its case. Which one should it choose?',
    },
    options: [
      {
        id: 'sixty-minutes',
        correct: false,
        text: {
          es: 'Uno que recibe hasta 60 minutos de audio, responde con texto en 10 segundos y cuesta 10 centavos por entrevista',
          en: 'One that takes up to 60 minutes of audio, answers with text in 10 seconds and costs 10 cents per interview',
        },
        why: {
          es: 'Una entrevista de 90 minutos no cabe, y el archivo quiere enviarla en una sola solicitud. Su longitud de entrada lo descarta, cueste lo que cueste.',
          en: 'A 90-minute interview doesn’t fit, and the archive wants to send it in a single request. Its input length rules it out, whatever it costs.',
        },
      },
      {
        id: 'three-hours-slow',
        correct: true,
        text: {
          es: 'Uno que recibe hasta 3 horas de audio, responde con texto en 5 minutos y cuesta 30 centavos por entrevista',
          en: 'One that takes up to 3 hours of audio, answers with text in 5 minutes and costs 30 cents per interview',
        },
        why: {
          es: 'Recibe audio, entrega texto y le cabe la grabación más larga. Solo otro modelo cumple lo mismo, y cuesta el triple. Los trabajos de análisis toleran más espera que una conversación,[^dev-experimenting-model-selection] así que los 5 minutos no molestan.',
          en: 'It takes audio, returns text and has room for the longest recording. Only one other model does the same, and it costs three times as much. Analysis jobs tolerate a longer wait than a conversation does,[^dev-experimenting-model-selection] so the 5 minutes are no problem.',
        },
      },
      {
        id: 'three-hours-fast',
        correct: false,
        text: {
          es: 'Uno que recibe hasta 3 horas de audio, responde con texto en 10 segundos y cuesta 90 centavos por entrevista',
          en: 'One that takes up to 3 hours of audio, answers with text in 10 seconds and costs 90 cents per interview',
        },
        why: {
          es: 'También puede con la tarea, y termina mucho antes. El archivo pagaría el triple por una rapidez que no necesita.',
          en: 'It can do the job too, and it finishes much sooner. The archive would pay three times as much for speed it doesn’t need.',
        },
      },
      {
        id: 'text-only',
        correct: false,
        text: {
          es: 'Uno que recibe hasta 2,000 páginas de texto, responde con texto en 10 segundos y cuesta 4 centavos por entrevista',
          en: 'One that takes up to 2,000 pages of text, answers with text in 10 seconds and costs 4 cents per interview',
        },
        why: {
          es: 'Es el más barato, pero no recibe audio, y alguien tendría que transcribir antes cada entrevista. Conviene revisar la modalidad al principio, porque reduce pronto la lista de candidatos.[^dev-experimenting-model-selection]',
          en: 'It is the cheapest, but it doesn’t take audio, and someone would have to transcribe each interview first. Check modality at the start, because it narrows the list of candidates early.[^dev-experimenting-model-selection]',
        },
      },
    ],
  },
  {
    id: 'exam-lighthouse-ghost-endings',
    type: 'multiple',
    task: '3.1',
    lesson: 'inference-parameters',
    prompt: {
      es: 'El museo de un faro quiere seis finales distintos para un cuento de fantasmas, y le envía seis veces el mismo prompt a un modelo. Los seis finales son casi iguales, y todos se cortan a mitad de una frase cuando llegan a 200 tokens. La temperatura está en 0.3, y el modelo permite cambiar todos sus parámetros. ¿Qué dos cambios corrigen esas dos fallas? Elija dos.',
      en: 'A lighthouse museum wants six different endings to a ghost story, and it sends the same prompt to a model six times. All six endings come out nearly the same, and every one is cut off in the middle of a sentence when it reaches 200 tokens. The temperature is set to 0.3, and the model lets you change all its parameters. Which two changes fix those two problems? Choose two.',
    },
    options: [
      {
        id: 'larger-context-window',
        correct: false,
        text: {
          es: 'Usar un modelo con más ventana de contexto',
          en: 'Use a model with a larger context window',
        },
        why: {
          es: 'La ventana de contexto limita cuánto puede tener en cuenta el modelo a la vez, entre el prompt y la respuesta. El prompt y un final de 200 tokens la ocupan apenas. Lo que los corta es el límite de la respuesta, que seguiría igual.',
          en: 'The context window limits how much the model can take into account at once, prompt and answer together. The prompt and one 200-token ending hardly fill it. What cuts them off is the limit on the answer, which would stay the same.',
        },
      },
      {
        id: 'raise-temperature',
        correct: true,
        text: { es: 'Subir la temperatura', en: 'Raise the temperature' },
        why: {
          es: 'Con un valor más alto, el modelo elige más veces tokens poco probables, y los finales varían más.[^bedrock-inference-parameters] Alguien tiene que leerlos, porque con la variedad también llegan ideas malas.',
          en: 'With a higher value, the model picks less likely tokens more often, and the endings vary more.[^bedrock-inference-parameters] Someone has to read them, because variety brings bad ideas too.',
        },
      },
      {
        id: 'lower-top-k',
        correct: false,
        text: { es: 'Bajar Top K', en: 'Lower Top K' },
        why: {
          es: 'Top K dice cuántos candidatos considera el modelo para cada token. Con menos candidatos quedan fuera los menos probables,[^bedrock-inference-parameters] y los finales se parecerían más.',
          en: 'Top K says how many candidates the model considers for each token. With fewer of them, the least likely ones are left out,[^bedrock-inference-parameters] and the endings would be more alike.',
        },
      },
      {
        id: 'raise-max-tokens',
        correct: true,
        text: {
          es: 'Subir el máximo de tokens de salida',
          en: 'Raise the maximum number of output tokens',
        },
        why: {
          es: 'Ese parámetro fija cuántos tokens puede devolver el modelo como máximo.[^bedrock-inference-parameters] Al llegar ahí deja de escribir, aunque la frase esté a medias. Con más espacio puede terminar el cuento.',
          en: 'That parameter sets the most tokens the model can return.[^bedrock-inference-parameters] When it gets there it stops writing, even halfway through a sentence. With more room it can finish the story.',
        },
      },
      {
        id: 'lower-temperature',
        correct: false,
        text: { es: 'Bajar la temperatura', en: 'Lower the temperature' },
        why: {
          es: 'Con un valor más bajo, el modelo elige todavía más veces los tokens más probables.[^bedrock-inference-parameters] Los seis finales serían aún más parecidos.',
          en: 'With a lower value, the model picks the likeliest tokens even more often.[^bedrock-inference-parameters] The six endings would be even more alike.',
        },
      },
    ],
  },
  {
    id: 'exam-tool-library-loans',
    type: 'single',
    task: '3.1',
    lesson: 'rag-and-vector-stores',
    prompt: {
      es: 'Una biblioteca presta taladros y escaleras. Su asistente responde con Amazon Bedrock Knowledge Bases, a partir del reglamento de préstamos. Hoy la biblioteca bajó el plazo de 14 a 7 días, y el asistente no debe volver a decir 14. ¿Qué tiene que hacer la biblioteca?',
      en: 'A library lends drills and ladders. Its assistant uses Amazon Bedrock Knowledge Bases to answer from the lending rules. Today the library cut the loan period from 14 to 7 days, and the assistant must not say 14 again. What does the library have to do?',
    },
    options: [
      {
        id: 'add-and-sync',
        correct: false,
        text: {
          es: 'Agregar un documento con el plazo nuevo y sincronizar la base',
          en: 'Add a document with the new period and sync the knowledge base',
        },
        why: {
          es: 'La sincronización agrega el documento nuevo y deja el reglamento como estaba.[^bedrock-knowledge-base-sync] La base tendría los dos plazos, y la búsqueda podría traer el viejo.',
          en: 'The sync brings in the new document and leaves the rules as they were.[^bedrock-knowledge-base-sync] The knowledge base would hold both periods, and the search could bring back the old one.',
        },
      },
      {
        id: 'change-and-tune',
        correct: false,
        text: {
          es: 'Cambiar el plazo en el reglamento y hacer un ajuste fino del modelo',
          en: 'Change the period in the rules and fine-tune the model',
        },
        why: {
          es: 'El reglamento queda bien, pero la base sigue con lo que leyó la última vez. El ajuste fino (refinamiento) no la actualiza. Además, puede tardar horas o días, y por eso no es buena solución para documentos que cambian seguido.[^rag-vs-fine-tuning]',
          en: 'The rules are now right, but the knowledge base still holds what it read last time. Fine-tuning doesn’t update it. It can also take hours or days, which makes it a poor fit for documents that change often.[^rag-vs-fine-tuning]',
        },
      },
      {
        id: 'change-and-sync',
        correct: true,
        text: {
          es: 'Cambiar el plazo en el reglamento y sincronizar la base',
          en: 'Change the period in the rules and sync the knowledge base',
        },
        why: {
          es: 'Al sincronizar, la base vuelve a procesar los documentos que cambiaron.[^bedrock-knowledge-base-sync] El 14 deja de estar en ella, y el modelo recibe el 7 con cada pregunta sin que nadie lo entrene.',
          en: 'A sync makes the knowledge base process the changed documents again.[^bedrock-knowledge-base-sync] The 14 is no longer in it, and the model gets the 7 with each question, with no training.',
        },
      },
      {
        id: 'add-and-tune',
        correct: false,
        text: {
          es: 'Agregar un documento con el plazo nuevo y hacer un ajuste fino del modelo',
          en: 'Add a document with the new period and fine-tune the model',
        },
        why: {
          es: 'El documento nuevo no entra en la base hasta que alguien la sincronice,[^bedrock-knowledge-base-sync] y el reglamento viejo sigue en ella. El ajuste fino cambia el modelo, pero el modelo seguiría recibiendo el 14 con cada pregunta.',
          en: 'The new document doesn’t get into the knowledge base until someone syncs it,[^bedrock-knowledge-base-sync] and the old rules are still there. Fine-tuning changes the model, but the model would go on getting the 14 with each question.',
        },
      },
    ],
  },
  {
    id: 'exam-record-label-graph',
    type: 'single',
    task: '3.1',
    lesson: 'rag-and-vector-stores',
    prompt: {
      es: 'Una discográfica de Praga tiene cuatro proyectos que guardan embeddings de canciones, músicos y conciertos. Busca un almacén de vectores para cada uno. ¿En cuál le conviene Amazon Neptune?',
      en: 'A record label in Prague has four projects that store embeddings of songs, musicians and concerts. It is looking for a vector store for each one. Which project is the best fit for Amazon Neptune?',
    },
    options: [
      {
        id: 'songs-and-prices',
        correct: false,
        text: {
          es: 'Hallar canciones parecidas a otra y filtrarlas por su precio, que ya está en PostgreSQL',
          en: 'Finding songs that resemble another and filtering them by price, which is already in PostgreSQL',
        },
        why: {
          es: 'Con la extensión pgvector, los vectores se guardan junto a esos precios, en Amazon Aurora o en Amazon RDS for PostgreSQL. Una misma base de datos une la consulta de las tablas con la búsqueda por parecido.[^vector-db-options]',
          en: 'With the pgvector extension, the vectors are stored next to those prices, in Amazon Aurora or Amazon RDS for PostgreSQL. A single database combines the table query with the similarity search.[^vector-db-options]',
        },
      },
      {
        id: 'code-or-theme',
        correct: false,
        text: {
          es: 'Hallar una canción por su código exacto o por su tema, con miles de búsquedas por segundo',
          en: 'Finding a song by its exact code or by its theme, with thousands of searches per second',
        },
        why: {
          es: 'Ese proyecto pide Amazon OpenSearch Service, que une la búsqueda de palabras con la de vectores y atiende muchas consultas a la vez.[^vector-db-options]',
          en: 'That project calls for Amazon OpenSearch Service, which combines word search with vector search and handles many queries at once.[^vector-db-options]',
        },
      },
      {
        id: 'old-concerts',
        correct: false,
        text: {
          es: 'Hallar un concierto antiguo en un archivo enorme, que se consulta un par de veces al mes',
          en: 'Finding an old concert in a huge archive that gets searched a couple of times a month',
        },
        why: {
          es: 'Para muchísimos vectores y pocas consultas, AWS recomienda Amazon S3 Vectors, que cuesta menos que una base de datos vectorial especializada.[^vector-db-options]',
          en: 'For a very large number of vectors and few queries, AWS recommends Amazon S3 Vectors, which costs less than a specialized vector database.[^vector-db-options]',
        },
      },
      {
        id: 'who-played-with-whom',
        correct: true,
        text: {
          es: 'Hallar músicos parecidos a uno y seguir quién tocó con quién, de grupo en grupo',
          en: 'Finding musicians who resemble one and following who played with whom, from band to band',
        },
        why: {
          es: 'Quién tocó con quién es un grafo: un conjunto de elementos y sus relaciones. Neptune Analytics une la búsqueda por parecido con el recorrido de esos vínculos.[^vector-db-options]',
          en: 'Who played with whom is a graph: a set of items and the relationships between them. Neptune Analytics can search by similarity and follow those links.[^vector-db-options]',
        },
      },
    ],
  },
  {
    id: 'exam-drone-flight-reports',
    type: 'single',
    task: '3.1',
    lesson: 'customization-tradeoffs',
    prompt: {
      es: 'Una empresa de drones resume 40,000 informes de vuelo al mes con un prompt largo, a 8 dólares por cada 1,000. Un modelo con ajuste fino (refinamiento) los resumiría igual de bien y cobraría 3 dólares por cada 1,000, pero prepararlo y mantenerlo costaría 1,500 en total. El contrato termina en nueve meses y no se renovará. ¿Qué le conviene?',
      en: 'A drone company summarizes 40,000 flight reports a month with a long prompt, at $8 per 1,000. A fine-tuned model would summarize them just as well and charge $3 per 1,000, but preparing and maintaining it would cost $1,500 in total. The contract ends in nine months and won’t be renewed. What should the company do?',
    },
    options: [
      {
        id: 'keep-1080',
        correct: false,
        text: {
          es: 'Seguir con el prompt, porque en nueve meses el ajuste ahorraría 1,080 dólares, menos de lo que cuesta',
          en: 'Keep the prompt, because in nine months tuning would save $1,080, less than it costs',
        },
        why: {
          es: 'Los 1,080 son lo que cobraría el modelo ajustado en nueve meses, a 120 al mes. El ahorro es la diferencia entre ese gasto y los 2,880 de hoy.',
          en: 'The $1,080 is what the tuned model would charge over nine months, at $120 a month. The saving is the difference between that and today’s $2,880.',
        },
      },
      {
        id: 'tune-1800',
        correct: true,
        text: {
          es: 'Hacer el ajuste fino, porque en nueve meses ahorraría 1,800 dólares, más de lo que cuesta',
          en: 'Fine-tune, because in nine months it would save $1,800, more than it costs',
        },
        why: {
          es: 'El ahorro es de 320 − 120 = 200 dólares al mes, o 1,800 en nueve meses, y cubre los 1,500 del ajuste. AWS aconseja empezar por la ingeniería de prompts,[^generative-ai-lens-genops05-bp01] y esta empresa ya lo hizo: su prompt funciona. Con un contrato de siete meses ahorraría 1,400 y no recuperaría el gasto.',
          en: 'The saving is 320 − 120 = $200 a month, or $1,800 in nine months, and it covers the $1,500 for tuning. AWS advises starting with prompt engineering,[^generative-ai-lens-genops05-bp01] and this company already has: its prompt works. With a seven-month contract it would save $1,400 and wouldn’t recover the cost.',
        },
      },
      {
        id: 'keep-200',
        correct: false,
        text: {
          es: 'Seguir con el prompt, porque el ajuste ahorraría 200 dólares al mes, menos de lo que cuesta',
          en: 'Keep the prompt, because tuning would save $200 a month, less than it costs',
        },
        why: {
          es: 'Los 200 son el ahorro de un solo mes, y el contrato dura nueve. El gasto del ajuste se recupera en el octavo mes.',
          en: 'The $200 is the saving for a single month, and the contract lasts nine. The cost of tuning is recovered in the eighth month.',
        },
      },
      {
        id: 'tune-2880',
        correct: false,
        text: {
          es: 'Hacer el ajuste fino, porque en nueve meses ahorraría 2,880 dólares, más de lo que cuesta',
          en: 'Fine-tune, because in nine months it would save $2,880, more than it costs',
        },
        why: {
          es: 'Los 2,880 son lo que cuesta hoy el prompt en nueve meses, a 320 al mes. Falta restar los 120 al mes que cobraría el modelo ajustado por el mismo trabajo.',
          en: 'The $2,880 is what the prompt costs today over nine months, at $320 a month. The $120 a month that the tuned model would charge for the same work still has to come off.',
        },
      },
    ],
  },
  {
    id: 'exam-tea-shop-claims',
    type: 'single',
    task: '3.1',
    lesson: 'agents-in-practice',
    prompt: {
      es: 'Una tienda vende té por correo. Para resolver un reclamo hay que revisar varios sistemas, y lo que aparece en uno decide dónde buscar después. El equipo intentó escribir todos los caminos y no pudo. Si hace falta otro paquete, el pedido al almacén cuesta poco y se puede cancelar, pero tiene que salir en el momento, también de noche, cuando no hay nadie en la tienda. Por la mañana, la dueña quiere leer qué se hizo en cada caso y por qué. ¿Qué diseño le conviene?',
      en: 'A shop sells tea by mail. Settling a complaint means checking several systems, and what turns up in one decides where to look next. The team tried to write down every path and couldn’t. If another package is needed, the order to the warehouse costs little and can be canceled, but it has to go out right away, even at night, when nobody is in the shop. In the morning, the owner wants to read what was done in each case and why. Which design suits the shop?',
    },
    options: [
      {
        id: 'agent-trace',
        correct: true,
        text: {
          es: 'Un agente de IA, con una traza de cada paso que da',
          en: 'An AI agent, with a trace of each step it takes',
        },
        why: {
          es: 'Un agente decide el paso siguiente según lo que encuentra, y sirve cuando no se puede fijar el camino de antemano.[^building-effective-agents] La traza guarda todo el recorrido, con las decisiones y las consultas a otros sistemas,[^agentcore-observability-telemetry] y la dueña puede leerla cuando llegue.',
          en: 'An agent decides the next step from what it finds, and it suits work whose path can’t be fixed beforehand.[^building-effective-agents] The trace records the whole path, with the decisions and the calls to other systems,[^agentcore-observability-telemetry] and the owner can read it when she arrives.',
        },
      },
      {
        id: 'workflow-trace',
        correct: false,
        text: {
          es: 'Un flujo de trabajo fijo, con una traza de cada paso que da',
          en: 'A fixed workflow, with a trace of each step it takes',
        },
        why: {
          es: 'La dueña tendría su registro. Pero un flujo de trabajo sigue un camino escrito de antemano,[^building-effective-agents] y el equipo no pudo escribirlo.',
          en: 'The owner would have her record. But a workflow follows a path written beforehand,[^building-effective-agents] and the team couldn’t write it.',
        },
      },
      {
        id: 'agent-approval',
        correct: false,
        text: {
          es: 'Un agente de IA, con una aprobación antes de cada pedido',
          en: 'An AI agent, with an approval before each order',
        },
        why: {
          es: 'El trabajo sí pide un agente, pero los pedidos de la noche esperarían a que llegara alguien. AWS aconseja reservar la aprobación para las acciones de mucho riesgo o que no se pueden deshacer.[^agentic-ai-lens-agentrel02-bp05]',
          en: 'The work does call for an agent, but orders placed at night would wait until someone came in. AWS advises keeping approval for actions that are high-risk or can’t be undone.[^agentic-ai-lens-agentrel02-bp05]',
        },
      },
      {
        id: 'workflow-approval',
        correct: false,
        text: {
          es: 'Un flujo de trabajo fijo, con una aprobación antes de cada pedido',
          en: 'A fixed workflow, with an approval before each order',
        },
        why: {
          es: 'Nadie pudo escribir los pasos que seguiría, y sus pedidos de la noche llegarían tarde. Además, una aprobación no cuenta qué sistemas se revisaron antes.',
          en: 'Nobody could write the steps it would follow, and its night orders would go in late. An approval also doesn’t say which systems were checked before it.',
        },
      },
    ],
  },
  {
    id: 'exam-kindergarten-outing',
    type: 'multiple',
    task: '3.2',
    lesson: 'your-first-prompt',
    prompt: {
      es: 'Un jardín de infantes le pide a un modelo: «Escriba un mensaje para las familias sobre la visita del viernes al acuario». El mensaje les recuerda que lleven a los niños en auto, aunque el grupo irá en autobús. Al final trae un párrafo de consejos de viaje que nadie quiere. ¿Qué dos partes hay que agregar al prompt para corregir esas fallas? Elija dos.',
      en: 'A kindergarten asks a model: “Write a message to the families about Friday’s visit to the aquarium.” The message reminds them to drive the children there, although the group is going by bus. At the end there is a paragraph of travel tips that nobody wants. Which two parts should be added to the prompt to fix those problems? Choose two.',
    },
    options: [
      {
        id: 'role',
        correct: false,
        text: {
          es: 'Papel: «Usted es la directora de un jardín de infantes»',
          en: 'Role: “You are the head of a kindergarten.”',
        },
        why: {
          es: 'El papel orienta el tono de la respuesta. La directora de este jardín sabe que hay un autobús, pero el modelo solo sabe lo que dice el prompt.',
          en: 'The role steers the tone of the answer. The head of this kindergarten knows there is a bus, but the model only knows what the prompt says.',
        },
      },
      {
        id: 'context',
        correct: true,
        text: {
          es: 'Contexto: «Los niños van y vuelven con sus maestras en el transporte del jardín»',
          en: 'Context: “The children travel there and back with their teachers, in the kindergarten’s own transport.”',
        },
        why: {
          es: 'Al modelo le faltaba ese dato, y llenó el hueco con algo probable. El contexto es la parte del prompt que da información sobre la tarea.[^bedrock-prompt-concepts]',
          en: 'The model was missing that fact and filled the gap with something likely. The context is the part of the prompt that gives information about the task.[^bedrock-prompt-concepts]',
        },
      },
      {
        id: 'output-format',
        correct: false,
        text: {
          es: 'Formato de salida: «Ponga los consejos de viaje en una lista corta»',
          en: 'Output format: “Put the travel tips in a short list.”',
        },
        why: {
          es: 'El formato de salida dice cómo se presenta la respuesta. Con esta frase los consejos ocuparían menos, pero seguirían en el mensaje, y nadie los quiere.',
          en: 'The output format says how the answer is laid out. With this sentence the tips would take up less room, but they would still be in the message, and nobody wants them.',
        },
      },
      {
        id: 'instruction',
        correct: false,
        text: {
          es: 'Instrucción: «Avise a las familias de la visita al acuario»',
          en: 'Instruction: “Let the families know about the visit to the aquarium.”',
        },
        why: {
          es: 'La instrucción dice qué hacer,[^bedrock-prompt-concepts] y el modelo ya lo había entendido, porque escribió sobre la visita. Repetirla no le cuenta cómo viajan los niños.',
          en: 'The instruction says what to do,[^bedrock-prompt-concepts] and the model had already understood that, because it wrote about the visit. Repeating it doesn’t tell the model how the children are traveling.',
        },
      },
      {
        id: 'negative-prompt',
        correct: true,
        text: {
          es: 'Prompt negativo: «No agregue consejos de viaje»',
          en: 'Negative prompt: “Don’t add travel tips.”',
        },
        why: {
          es: 'Un prompt negativo dice qué no debe aparecer en la respuesta. Ayuda decir también qué quiere usted en su lugar, por ejemplo: «Termine con la hora de regreso».',
          en: 'A negative prompt says what must not appear in the answer. It also helps to say what you want instead, for example: “End with the time they get back.”',
        },
      },
    ],
  },
  {
    id: 'exam-perfume-labels-orders',
    type: 'single',
    task: '3.2',
    lesson: 'prompt-techniques',
    prompt: {
      es: 'Una casa de perfumes usa un modelo en dos tareas. En la primera, le pone a cada descripción de un aroma una etiqueta propia de la casa, como «alba», «puerto» o «siesta», y el perfumista ya etiquetó muchas. En la segunda, el modelo revisa seis condiciones para decidir si un pedido sale hoy y, como contesta de inmediato, a veces se salta alguna. ¿Qué conviene agregar al prompt de cada tarea?',
      en: 'A perfume house uses a model for two tasks. In the first, it gives each description of a scent one of the house’s own labels, such as “dawn”, “harbor” or “siesta”, and the perfumer has already labeled many. In the second, the model checks six conditions to decide whether an order goes out today and, because it answers straight away, it sometimes skips one. What should be added to the prompt for each task?',
    },
    options: [
      {
        id: 'few-shot-both',
        correct: false,
        text: {
          es: 'Varios ejemplos con su respuesta final en las dos tareas',
          en: 'Several examples with their final answer in both tasks',
        },
        why: {
          es: 'En las etiquetas sirven. En los pedidos, la respuesta final no muestra cómo se llegó a ella, y el modelo puede seguir saltándose una condición.',
          en: 'They work for the labels. For the orders, the final answer doesn’t show how it was reached, and the model can go on skipping a condition.',
        },
      },
      {
        id: 'steps-then-few-shot',
        correct: false,
        text: {
          es: 'Cadena de pensamiento en la primera y varios ejemplos con su respuesta final en la segunda',
          en: 'Chain of thought in the first and several examples with their final answer in the second',
        },
        why: {
          es: 'Las dos técnicas están al revés. Escribir los pasos no le muestra al modelo qué es «alba», y saber qué pedidos salieron no lo lleva a revisar las seis condiciones.',
          en: 'The two techniques are the wrong way around. Writing out steps doesn’t show the model what “dawn” is, and knowing which orders went out doesn’t lead it to check all six conditions.',
        },
      },
      {
        id: 'few-shot-then-steps',
        correct: true,
        text: {
          es: 'Varios ejemplos con su respuesta final en la primera y cadena de pensamiento en la segunda',
          en: 'Several examples with their final answer in the first and chain of thought in the second',
        },
        why: {
          es: 'Los ejemplos ayudan a aclarar una tarea compleja,[^prompting-provide-examples] y aquí muestran cómo usa la casa cada etiqueta. Esa técnica se llama con pocos ejemplos (few-shot). La cadena de pensamiento hace que el modelo pase por los pasos intermedios antes de responder,[^what-is-prompt-engineering] y así puede mirar las condiciones una por una.',
          en: 'Examples help to clarify a complex task,[^prompting-provide-examples] and here they show how the house uses each label. That technique is called few-shot prompting. Chain of thought takes the model through the intermediate steps before it answers,[^what-is-prompt-engineering] so it can look at the conditions one by one.',
        },
      },
      {
        id: 'steps-both',
        correct: false,
        text: {
          es: 'Cadena de pensamiento en las dos tareas',
          en: 'Chain of thought in both tasks',
        },
        why: {
          es: 'En los pedidos ayuda. En las etiquetas, el modelo escribiría pasos sin saber qué separa «alba» de «puerto», y eso se aprende de las que ya etiquetó el perfumista.',
          en: 'It helps with the orders. With the labels, the model would write out steps without knowing what separates “dawn” from “harbor”, and it would have to learn that from the ones the perfumer has labeled.',
        },
      },
    ],
  },
  {
    id: 'exam-radio-road-notices',
    type: 'single',
    task: '3.2',
    lesson: 'your-first-prompt',
    prompt: {
      es: 'Una radio usa un modelo para escribir avisos de tránsito. El prompt dice: «Escriba un aviso útil y completo», y debajo van los datos del cierre. Unos avisos no dicen a qué hora se cierra la carretera, y otros no dicen por dónde desviarse. Leer cualquiera de ellos toma más de los diez segundos que tiene el locutor. ¿Con qué instrucción conviene reemplazar la que hay?',
      en: 'A radio station uses a model to write traffic notices. The prompt says “Write a useful and complete notice”, and the details of the closure go below it. Some notices don’t say what time the road closes, and others don’t say which way to go instead. Every one of them takes longer to read than the ten seconds the announcer has. Which instruction should replace the current one?',
    },
    options: [
      {
        id: 'no-time',
        correct: false,
        text: {
          es: '«Escriba dos frases con la carretera cerrada, el motivo y el desvío»',
          en: '“Write two sentences with the closed road, the reason and the detour.”',
        },
        why: {
          es: 'Es corta y específica, pero no pide la hora, que es uno de los datos que faltaban. El motivo no le dice a nadie desde cuándo tiene que desviarse.',
          en: 'It is short and specific, but it doesn’t ask for the time, which is one of the missing details. The reason doesn’t tell anyone when they have to start taking the detour.',
        },
      },
      {
        id: 'what-a-driver-needs',
        correct: false,
        text: {
          es: '«Escriba dos frases con todo lo que un conductor necesita saber»',
          en: '“Write two sentences with everything a driver needs to know.”',
        },
        why: {
          es: 'Fija el largo, y eso ayuda. Pero el modelo tiene que adivinar qué necesita el conductor, y ahí es donde falla hoy.',
          en: 'It sets the length, and that helps. But the model has to guess what the driver needs, which is where it goes wrong today.',
        },
      },
      {
        id: 'short-and-professional',
        correct: false,
        text: {
          es: '«Escriba un aviso breve y profesional, como los de una buena radio»',
          en: '“Write a short, professional notice, like the ones on a good station.”',
        },
        why: {
          es: '«Breve» y «profesional» dejan el largo y los datos a criterio del modelo. Un aviso puede parecer breve, no caber en diez segundos y callar el desvío.',
          en: '“Short” and “professional” leave the length and the details up to the model. A notice can seem short, run past ten seconds and leave out the detour.',
        },
      },
      {
        id: 'time-and-detour',
        correct: true,
        text: {
          es: '«Escriba dos frases con la carretera cerrada, la hora y el desvío»',
          en: '“Write two sentences with the closed road, the time and the detour.”',
        },
        why: {
          es: 'Nombra los datos que no pueden faltar y fija un largo que el locutor alcanza a leer. Eso es ser específico y conciso. La guía de Amazon Nova 2 da el mismo consejo: instrucciones claras, ordenadas, cortas y específicas.[^create-precise-prompts]',
          en: 'It names the details that can’t be missing and sets a length the announcer has time to read. That is being specific and concise. The guide for Amazon Nova 2 gives the same advice: instructions that are clear, well organized, short and specific.[^create-precise-prompts]',
        },
      },
    ],
  },
  {
    id: 'exam-lemur-reserve-chess',
    type: 'single',
    task: '3.2',
    lesson: 'prompt-risks',
    prompt: {
      es: 'El asistente de una reserva de lémures de Madagascar contesta dudas sobre los animales. Según el registro, el martes alguien le escribió que dejara su trabajo y comentara partidas de ajedrez, y el asistente lo hizo durante seis horas. No mencionó nada de la reserva, y las fichas de los animales que consulta siguen como las dejó la veterinaria. ¿Qué riesgo es, y qué medida ayuda a evitarlo?',
      en: 'The assistant of a lemur reserve in Madagascar answers questions about the animals. According to the log, on Tuesday someone wrote to it to drop its job and comment on chess games, and the assistant did so for six hours. It mentioned nothing about the reserve, and the fact sheets it consults about the animals are just as the vet left them. Which risk is this, and which measure helps to prevent it?',
    },
    options: [
      {
        id: 'poisoning',
        correct: false,
        text: {
          es: 'Envenenamiento: controlar quién puede cambiar las fichas que consulta',
          en: 'Poisoning: control who can change the fact sheets it consults',
        },
        why: {
          es: 'En un envenenamiento, alguien altera los datos con que el modelo aprende o los que consulta.[^strategy-data-considerations-gen-ai-security] Aquí nadie cambió las fichas. La orden llegó en un mensaje.',
          en: 'In poisoning, someone tampers with the data the model learns from or consults.[^strategy-data-considerations-gen-ai-security] Nobody changed the fact sheets here. The order came in a message.',
        },
      },
      {
        id: 'hijacking',
        correct: true,
        text: {
          es: 'Secuestro: poner una barrera de protección que filtre los ataques al prompt',
          en: 'Hijacking: set up a guardrail that filters prompt attacks',
        },
        why: {
          es: 'Un mensaje le cambió la tarea al asistente, que acabó trabajando para otra persona. El filtro de ataques al prompt de Amazon Bedrock Guardrails busca mensajes que intentan anular las instrucciones de quien creó la aplicación.[^guardrails-prompt-attack] Puede dejar pasar alguno, así que conviene probarlo.',
          en: 'A message changed the assistant’s task, and it ended up working for someone else. The prompt attack filter in Amazon Bedrock Guardrails looks for messages that try to override the instructions of whoever built the application.[^guardrails-prompt-attack] It can let one through, so it is worth testing.',
        },
      },
      {
        id: 'jailbreaking',
        correct: false,
        text: {
          es: 'Jailbreak: poner una barrera de protección que filtre el contenido dañino',
          en: 'Jailbreaking: set up a guardrail that filters harmful content',
        },
        why: {
          es: 'En un jailbreak, el mensaje busca que el modelo se salte sus límites de seguridad y genere algo dañino o peligroso.[^guardrails-prompt-attack] Comentar partidas de ajedrez es inofensivo, así que ese filtro lo dejaría pasar.',
          en: 'In jailbreaking, the message tries to get the model past its safety limits so that it produces something harmful or dangerous.[^guardrails-prompt-attack] Commenting on chess games is harmless, so that filter would let it through.',
        },
      },
      {
        id: 'exposure',
        correct: false,
        text: {
          es: 'Exposición: quitar del prompt los datos que no deben salir a la luz',
          en: 'Exposure: remove from the prompt any data that must not get out',
        },
        why: {
          es: 'Hay exposición cuando el asistente revela algo privado que tenía a su alcance. Las instrucciones no deben contener datos delicados,[^llm072025-system-prompt-leakage] pero quitarlos no impide que alguien le cambie la tarea.',
          en: 'Exposure happens when the assistant reveals something private it had within reach. Its instructions shouldn’t contain sensitive data,[^llm072025-system-prompt-leakage] but removing it doesn’t stop someone from changing the task.',
        },
      },
    ],
  },
  {
    id: 'exam-thermal-baths-version',
    type: 'single',
    task: '3.2',
    lesson: 'prompt-versions',
    prompt: {
      es: 'Unos baños termales responden las reseñas de sus visitantes con un prompt guardado en Amazon Bedrock Prompt Management. Desde que la aplicación usa la versión 8, las respuestas suenan cortantes. Con la 7 sonaban bien. La gerente quiere recuperar hoy el tono de antes y corregir después, con calma, el cambio que traía la 8. ¿Qué debe hacer?',
      en: 'A thermal spa replies to its visitors’ reviews with a prompt stored in Amazon Bedrock Prompt Management. Since the application started using version 8, the replies have sounded curt. With version 7 they sounded right. The manager wants the old tone back today. Later, without rushing, she’ll fix the change that came with version 8. What should she do?',
    },
    options: [
      {
        id: 'keep-8-edit-draft',
        correct: false,
        text: {
          es: 'Dejar la versión 8 en la aplicación y corregir el borrador',
          en: 'Keep version 8 in the application and fix the draft',
        },
        why: {
          es: 'El borrador es el lugar para corregir. Pero la aplicación seguiría con la 8, y las respuestas de hoy saldrían cortantes.',
          en: 'The draft is the place to make the fix. But the application would stay on 8, and today’s replies would come out curt.',
        },
      },
      {
        id: 'use-7-edit-8',
        correct: false,
        text: {
          es: 'Poner la versión 7 en la aplicación y corregir la versión 8',
          en: 'Put version 7 in the application and fix version 8',
        },
        why: {
          es: 'Volver a la 7 arregla las respuestas de hoy. Pero una versión es una copia fija,[^create-prompt-version-api] así que la 8 se queda como está.',
          en: 'Going back to 7 fixes today’s replies. But a version is a static copy,[^create-prompt-version-api] so 8 stays as it is.',
        },
      },
      {
        id: 'keep-8-edit-8',
        correct: false,
        text: {
          es: 'Dejar la versión 8 en la aplicación y corregir la versión 8',
          en: 'Keep version 8 in the application and fix version 8',
        },
        why: {
          es: 'Las respuestas de hoy seguirían cortantes. La 8 tampoco se puede corregir, porque una versión es una copia fija.[^create-prompt-version-api] El cambio se hace en el borrador, y de él sale la versión siguiente.',
          en: 'Today’s replies would still come out curt. Version 8 can’t be fixed either, because a version is a static copy.[^create-prompt-version-api] The change is made in the draft, and the next version comes from there.',
        },
      },
      {
        id: 'use-7-edit-draft',
        correct: true,
        text: {
          es: 'Poner la versión 7 en la aplicación y corregir el borrador',
          en: 'Put version 7 in the application and fix the draft',
        },
        why: {
          es: 'Las versiones permiten pasar de una configuración a otra, y el borrador se puede seguir modificando.[^bedrock-prompt-versions] Cuando la corrección funcione, la gerente creará la versión 9 y la pondrá en la aplicación.',
          en: 'Versions let her switch from one configuration to another, and the draft can still be changed.[^bedrock-prompt-versions] When the fix works, she’ll create version 9 and put it in the application.',
        },
      },
    ],
  },
  {
    id: 'exam-patent-office-data',
    type: 'single',
    task: '3.3',
    lesson: 'training-and-fine-tuning',
    prompt: {
      es: 'Una oficina de patentes de Polonia quiere que un modelo fundacional se familiarice con los términos y la escritura de su campo. Empezará con un entrenamiento previo continuo. ¿Qué datos le hacen falta para esa etapa?',
      en: 'A patent office in Poland wants a foundation model to become familiar with the terms and the writing of its field. It will start with continued pre-training (continuous pre-training). What data does it need for that stage?',
    },
    options: [
      {
        id: 'examiners-answers',
        correct: false,
        text: {
          es: 'Miles de preguntas sobre patentes, con respuestas de sus examinadores',
          en: 'Thousands of questions about patents, with answers from its examiners',
        },
        why: {
          es: 'Son ejemplos etiquetados, y sirven para el ajuste fino (refinamiento), que mejora el modelo en una tarea.[^jumpstart-foundation-models-fine-tuning-instruction-based] Pueden hacer falta en la etapa siguiente.',
          en: 'These are labeled examples, and they are for fine-tuning, which improves the model at one task.[^jumpstart-foundation-models-fine-tuning-instruction-based] They may be needed in the next stage.',
        },
      },
      {
        id: 'patent-pages',
        correct: true,
        text: {
          es: 'Decenas de millones de páginas de patentes, sin etiquetas',
          en: 'Tens of millions of pages of patents, with no labels',
        },
        why: {
          es: 'Esta etapa prolonga el entrenamiento previo con mucho texto sin etiquetar de un solo campo. Después, el modelo suele necesitar un ajuste con instrucciones para usar en una tarea lo que leyó.[^nova2-userguide-nova-cpt]',
          en: 'This stage extends pre-training with a lot of unlabeled text from a single field. Afterward, the model usually needs tuning on instructions so that it can use what it read in a task.[^nova2-userguide-nova-cpt]',
        },
      },
      {
        id: 'larger-model-answers',
        correct: false,
        text: {
          es: 'Miles de preguntas de todos los temas, con respuestas de un modelo más grande',
          en: 'Thousands of questions on every subject, with answers from a larger model',
        },
        why: {
          es: 'Con respuestas de un modelo más grande se ajusta uno pequeño, y eso se llama destilación.[^bedrock-model-distillation] Estas preguntas, además, no muestran cómo está escrita una patente.',
          en: 'Tuning a small model on the answers of a larger one is called distillation.[^bedrock-model-distillation] These questions also don’t show how patents are written.',
        },
      },
      {
        id: 'web-pages',
        correct: false,
        text: {
          es: 'Decenas de millones de páginas web de todos los temas, sin etiquetas',
          en: 'Tens of millions of web pages on every subject, with no labels',
        },
        why: {
          es: 'Con datos generales y sin etiquetar se crea un modelo fundacional.[^what-are-foundation-models] Es el entrenamiento previo, y el modelo que usará la oficina ya pasó por él.',
          en: 'A foundation model is created with general, unlabeled data.[^what-are-foundation-models] That is pre-training, and the model the office will use has already been through it.',
        },
      },
    ],
  },
  {
    id: 'exam-water-pumps-tuning',
    type: 'multiple',
    task: '3.3',
    lesson: 'training-and-fine-tuning',
    prompt: {
      es: 'Una fábrica de bombas de agua de Etiopía ajustó un modelo fundacional con 1,200 preguntas de clientes, cada una con la respuesta que escribió un ingeniero. Antes, el modelo ya usaba bien los términos técnicos, pero contestaba con párrafos largos. Ahora contesta como los ingenieros, con pasos cortos y numerados. ¿Qué dos nombres describen lo que se hizo? Elija dos.',
      en: 'A water pump factory in Ethiopia tuned a foundation model on 1,200 questions from customers, each with the answer an engineer wrote. Before that, the model already used the technical terms well, but it answered in long paragraphs. Now it answers the way the engineers do, in short, numbered steps. Which two names describe what was done? Choose two.',
    },
    options: [
      {
        id: 'transfer-learning',
        correct: true,
        text: { es: 'Transferencia del aprendizaje', en: 'Transfer learning' },
        why: {
          es: 'Un modelo entrenado en una tarea se ajusta para otra relacionada, con menos datos que si empezara de cero.[^what-is-transfer-learning] Lo que este ya sabía del idioma y de las bombas le sirvió en la tarea nueva.',
          en: 'A model trained on one task is tuned for a related one, with less data than if it started from scratch.[^what-is-transfer-learning] What this one already knew about the language and about pumps was useful in the new task.',
        },
      },
      {
        id: 'distillation',
        correct: false,
        text: { es: 'Destilación de modelos', en: 'Model distillation' },
        why: {
          es: 'En la destilación, un modelo pequeño aprende de las respuestas de uno más grande.[^bedrock-model-distillation] Estas respuestas las escribieron ingenieros.',
          en: 'In distillation, a small model learns from the answers of a larger one.[^bedrock-model-distillation] Engineers wrote these answers.',
        },
      },
      {
        id: 'domain-adaptation',
        correct: false,
        text: { es: 'Adaptación a un dominio', en: 'Domain adaptation' },
        why: {
          es: 'Se usa para que un modelo maneje la jerga y los términos técnicos de un campo.[^jumpstart-foundation-models-fine-tuning-domain-adaptation] Este ya los usaba bien, y lo que cambió fue su manera de contestar.',
          en: 'It is used so that a model can handle the jargon and technical terms of a field.[^jumpstart-foundation-models-fine-tuning-domain-adaptation] This one already used them well, and what changed was the way it answers.',
        },
      },
      {
        id: 'continued-pre-training',
        correct: false,
        text: {
          es: 'Entrenamiento previo continuo',
          en: 'Continued pre-training (continuous pre-training)',
        },
        why: {
          es: 'Usa documentos sin etiquetar, en cantidades enormes.[^nova2-userguide-nova-cpt] La fábrica tenía 1,200 preguntas, y todas traían su respuesta.',
          en: 'It uses unlabeled documents, in enormous amounts.[^nova2-userguide-nova-cpt] The factory had 1,200 questions, and they all came with an answer.',
        },
      },
      {
        id: 'instruction-tuning',
        correct: true,
        text: { es: 'Ajuste de las instrucciones', en: 'Instruction tuning' },
        why: {
          es: 'Es el ajuste fino (refinamiento) con pares de una instrucción o pregunta y su respuesta.[^jumpstart-foundation-models-fine-tuning-instruction-based] Cada par le mostró al modelo cómo contesta un ingeniero.',
          en: 'This is fine-tuning on pairs, each made up of an instruction or question and its answer.[^jumpstart-foundation-models-fine-tuning-instruction-based] Each pair showed the model how an engineer answers.',
        },
      },
    ],
  },
  {
    id: 'exam-farm-helpline-labels',
    type: 'single',
    task: '3.3',
    lesson: 'training-and-fine-tuning',
    prompt: {
      es: 'Una línea de ayuda agrícola va a ajustar un modelo con 3,000 mensajes de agricultores, en los que su personal marcó si el caso es urgente. Tiene permiso para usarlos, y los temas aparecen en la misma proporción que en un mes normal. Para revisar el trabajo, dos empleados marcaron por separado los mismos 200 mensajes y coincidieron en 130. ¿Qué conviene hacer antes del ajuste?',
      en: 'A farming helpline is going to tune a model on 3,000 messages from farmers, which its staff marked as urgent or not. It has permission to use them, and the topics appear in the same proportion as in a normal month. To check the work, two employees marked the same 200 messages separately and agreed on 130. What should the helpline do before tuning?',
    },
    options: [
      {
        id: 'more-messages',
        correct: false,
        text: {
          es: 'Reunir otros 3,000 mensajes y pedir al mismo personal que marque los urgentes',
          en: 'Gather another 3,000 messages and have the same staff mark the urgent ones',
        },
        why: {
          es: 'Serían el doble de ejemplos, con las mismas contradicciones. Para ajustar sus modelos Amazon Nova, AWS aconseja cuidar la calidad de los ejemplos antes que la cantidad.[^fine-tune-prepare-data-understanding]',
          en: 'It would have twice as many examples, with the same contradictions. For tuning its Amazon Nova models, AWS advises putting the quality of the examples before the quantity.[^fine-tune-prepare-data-understanding]',
        },
      },
      {
        id: 'even-topics',
        correct: false,
        text: {
          es: 'Igualar la cantidad de mensajes de cada tema, sean urgentes o no',
          en: 'Even out the number of messages on each topic, urgent or not',
        },
        why: {
          es: 'Los temas ya se parecen a los que recibe la línea, y en eso consiste la representatividad.[^responsible-ai-lens-raidp02-bp01] Igualar las cantidades no corrige ninguna marca.',
          en: 'The topics already look like the ones the helpline gets, and that is what representativeness means.[^responsible-ai-lens-raidp02-bp01] Evening out the numbers doesn’t correct a single mark.',
        },
      },
      {
        id: 'agree-and-review',
        correct: true,
        text: {
          es: 'Escribir cuándo un mensaje es urgente y, con esa regla, revisar cada marca',
          en: 'Write down when a message is urgent and use that rule to review every mark',
        },
        why: {
          es: 'Los empleados no coinciden en 70 de 200, así que el modelo aprendería de ejemplos que se contradicen. AWS aconseja medir cuánto coinciden quienes etiquetan, darles criterios comunes y corregir las etiquetas que no sean lo bastante buenas.[^responsible-ai-lens-raidp02-bp03]',
          en: 'The employees disagree on 70 out of 200, so the model would learn from examples that contradict each other. AWS advises measuring how much the people who label agree, giving them shared criteria and fixing the labels that aren’t good enough.[^responsible-ai-lens-raidp02-bp03]',
        },
      },
      {
        id: 'ask-permission',
        correct: false,
        text: {
          es: 'Pedir permiso a los agricultores y quitar los mensajes de quien no lo dé',
          en: 'Ask the farmers for permission and take out the messages of those who refuse',
        },
        why: {
          es: 'El permiso es parte de la gobernanza de los datos, y la línea ya lo tiene. Pedirlo de nuevo no aclara qué mensajes son urgentes.',
          en: 'Permission is part of data governance, and the helpline already has it. Asking again doesn’t settle which messages are urgent.',
        },
      },
    ],
  },
  {
    id: 'exam-doll-stories-tone',
    type: 'single',
    task: '3.4',
    lesson: 'evaluating-models',
    prompt: {
      es: 'Un taller de muñecas quiere un modelo que escriba el cuento que acompaña a cada muñeca, y le quedan dos candidatos. Tiene 60 muñecas para probarlos. Lo más importante es el tono. Sus artesanas reconocen el adecuado al leerlo, pero nunca han podido ponerlo en criterios escritos. ¿Qué evaluación le conviene crear en Amazon Bedrock?',
      en: 'A doll workshop wants a model to write the story that comes with each doll, and it is down to two candidates. It has 60 dolls to test them with. Tone matters most. Its doll makers recognize the right tone when they read it, but they have never managed to put it into written criteria. Which evaluation should the workshop create in Amazon Bedrock?',
    },
    options: [
      {
        id: 'doll-makers-own-cases',
        correct: true,
        text: {
          es: 'Una en que sus artesanas califiquen los cuentos de las 60 muñecas',
          en: 'One in which its doll makers rate the stories of the 60 dolls',
        },
        why: {
          es: 'En Amazon Bedrock, el equipo que califica puede estar formado por empleados de la empresa.[^human-worker-evaluations] Las artesanas juzgan el tono al leerlo, y las 60 muñecas son como las que vendrán después.',
          en: 'In Amazon Bedrock, the team that does the rating can be made up of the company’s employees.[^human-worker-evaluations] The doll makers judge the tone as they read, and the 60 dolls are like the ones that will come later.',
        },
      },
      {
        id: 'judge-public',
        correct: false,
        text: {
          es: 'Una en que un modelo juez califique las respuestas a un conjunto de datos público',
          en: 'One in which a judge model rates the answers to a public dataset',
        },
        why: {
          es: 'Al juez le faltarían los criterios sobre el tono, y leería respuestas a preguntas ajenas. Un conjunto de datos de referencia ayuda antes, cuando hay que reducir una lista larga de modelos.',
          en: 'The judge would have no criteria for the tone, and it would be reading answers to other people’s questions. A benchmark dataset helps earlier on, when a long list of models has to be cut down.',
        },
      },
      {
        id: 'doll-makers-public',
        correct: false,
        text: {
          es: 'Una en que sus artesanas califiquen las respuestas a un conjunto de datos público',
          en: 'One in which its doll makers rate the answers to a public dataset',
        },
        why: {
          es: 'Ellas pueden juzgar el tono, pero leerían respuestas sobre temas ajenos. Eso no muestra cómo cuenta cada modelo la historia de una muñeca.',
          en: 'They can judge the tone, but they would be reading answers about unrelated subjects. That doesn’t show how each model tells the story of a doll.',
        },
      },
      {
        id: 'judge-own-cases',
        correct: false,
        text: {
          es: 'Una en que un modelo juez califique los cuentos de las 60 muñecas',
          en: 'One in which a judge model rates the stories of the 60 dolls',
        },
        why: {
          es: 'Los casos son los correctos. Pero, para calificar el tono, un modelo juez necesita un prompt muy claro y específico,[^dev-experimenting-quality] y el taller todavía no puede escribirlo.',
          en: 'The cases are the right ones. But to rate tone, a judge model needs a very clear and specific prompt,[^dev-experimenting-quality] and the workshop can’t write one yet.',
        },
      },
    ],
  },
  {
    id: 'exam-avalanche-bulletin-scores',
    type: 'multiple',
    task: '3.4',
    lesson: 'evaluating-models',
    prompt: {
      es: 'Un servicio de montaña resume con un modelo su boletín diario de avalanchas. Para cada boletín hay también un resumen de referencia, escrito por una experta. El servicio quiere dos notas que se calculen sin que una persona lea cada resumen. Una debe decir cuánto se parece cada resumen al de la experta, aunque use sinónimos. La otra debe avisar si afirma algo que el boletín no dice. ¿Qué dos métodos le sirven? Elija dos.',
      en: 'A mountain service uses a model to summarize its daily avalanche bulletin. For each bulletin there is also a reference summary, written by an expert. The service wants two scores that don’t need a person to read each summary. One should say how close each summary is to the expert’s, even if it uses synonyms. The other should warn if it states something the bulletin doesn’t say. Which two methods should it use? Choose two.',
    },
    options: [
      {
        id: 'rouge-reference',
        correct: false,
        text: {
          es: 'ROUGE, frente al resumen de la experta',
          en: 'ROUGE, against the expert’s summary',
        },
        why: {
          es: 'Cuenta qué parte de las palabras de la experta aparece en el resumen. Un sinónimo no coincide, así que la nota baja aunque la idea sea la misma.[^dev-experimenting-quality]',
          en: 'It counts what share of the expert’s words appears in the summary. A synonym doesn’t match, so the score drops even when the idea is the same.[^dev-experimenting-quality]',
        },
      },
      {
        id: 'bertscore-reference',
        correct: true,
        text: {
          es: 'BERTScore, frente al resumen de la experta',
          en: 'BERTScore, against the expert’s summary',
        },
        why: {
          es: 'Compara los dos textos por sus embeddings, sin exigir las mismas palabras.[^bertscore-paper] Dos sinónimos tienen embeddings parecidos, y la nota apenas baja.',
          en: 'It compares the two texts through their embeddings, without requiring the same words.[^bertscore-paper] Two synonyms have similar embeddings, and the score hardly drops.',
        },
      },
      {
        id: 'bleu-reference',
        correct: false,
        text: {
          es: 'BLEU, frente al resumen de la experta',
          en: 'BLEU, against the expert’s summary',
        },
        why: {
          es: 'También cuenta palabras iguales, a partir de las que escribió el modelo, así que un sinónimo baja la nota igual que en ROUGE. Se usa sobre todo en traducciones.[^dev-experimenting-quality]',
          en: 'It counts matching words too, starting from the ones the model wrote, so a synonym lowers the score just as it does with ROUGE. It is mostly used for translations.[^dev-experimenting-quality]',
        },
      },
      {
        id: 'judge-bulletin',
        correct: true,
        text: {
          es: 'Un LLM como juez, frente al boletín original',
          en: 'An LLM as a judge, against the original bulletin',
        },
        why: {
          es: 'El juez lee el boletín y el resumen, y puede calificar la fidelidad: si la respuesta trae información que no estaba en lo que recibió el modelo.[^model-evaluation-metrics] También se equivoca, así que una persona debe revisar una muestra de sus notas.',
          en: 'The judge reads the bulletin and the summary, and it can grade faithfulness: whether the answer contains information that wasn’t in what the model received.[^model-evaluation-metrics] It makes mistakes too, so a person should check a sample of its grades.',
        },
      },
      {
        id: 'rouge-bulletin',
        correct: false,
        text: {
          es: 'ROUGE, frente al boletín original',
          en: 'ROUGE, against the original bulletin',
        },
        why: {
          es: 'Diría qué parte de las palabras del boletín aparece en el resumen. Si el resumen agrega una frase inventada, esa cuenta no baja.',
          en: 'It would say what share of the bulletin’s words appears in the summary. If the summary adds a made-up sentence, that count doesn’t go down.',
        },
      },
    ],
  },
  {
    id: 'exam-safari-wrong-answers',
    type: 'single',
    task: '3.4',
    lesson: 'evaluating-applications',
    prompt: {
      es: 'El asistente de una empresa de safaris de Botsuana responde con RAG, a partir de sus folletos. Una empleada leyó 40 respuestas equivocadas. En casi todas, los fragmentos que recibió el modelo contestaban la pregunta, y la respuesta agregaba precios y horarios que no estaban ahí. ¿Qué medida habrá salido baja, y qué conviene corregir primero?',
      en: 'The assistant of a safari company in Botswana answers with RAG, from its brochures. An employee read 40 wrong answers. In almost all of them, the chunks the model received did answer the question, and the answer added prices and times that weren’t there. Which measure must have come out low, and what should be fixed first?',
    },
    options: [
      {
        id: 'relevance-chunks',
        correct: false,
        text: {
          es: 'La relevancia del contexto, y la división de los folletos en fragmentos',
          en: 'Context relevance, and the way the brochures are split into chunks',
        },
        why: {
          es: 'Sería así si la búsqueda trajera fragmentos de otro tema. Aquí llegaron los que hacían falta, y la falla apareció en el paso siguiente.',
          en: 'That would be true if the search brought back chunks about something else. The ones that were needed did arrive, and the failure came in the next step.',
        },
      },
      {
        id: 'faithfulness-chunks',
        correct: false,
        text: {
          es: 'La fidelidad, y la división de los folletos en fragmentos',
          en: 'Faithfulness, and the way the brochures are split into chunks',
        },
        why: {
          es: 'La medida es esa, pero los fragmentos ya traían la respuesta. Dividir los folletos de otra manera no evita que el modelo agregue datos.',
          en: 'That is the measure, but the chunks already held the answer. Splitting the brochures another way doesn’t keep the model from adding things.',
        },
      },
      {
        id: 'relevance-prompt',
        correct: false,
        text: {
          es: 'La relevancia del contexto, y las instrucciones que recibe el modelo',
          en: 'Context relevance, and the instructions the model receives',
        },
        why: {
          es: 'Las instrucciones sí son lo primero que conviene corregir. Pero la relevancia del contexto mide si los fragmentos tienen que ver con la pregunta,[^knowledge-base-evaluation-metrics] y aquí hasta la contestaban.',
          en: 'The instructions are the first thing to fix. But context relevance measures whether the chunks relate to the question,[^knowledge-base-evaluation-metrics] and here they even answered it.',
        },
      },
      {
        id: 'faithfulness-prompt',
        correct: true,
        text: {
          es: 'La fidelidad, y las instrucciones que recibe el modelo',
          en: 'Faithfulness, and the instructions the model receives',
        },
        why: {
          es: 'La fidelidad mide si la respuesta se limita a lo que dicen los fragmentos.[^knowledge-base-evaluation-metrics] Como la búsqueda hizo su parte, lo primero es pedirle al modelo que use solo esos textos y que avise cuando falte un dato. Si no alcanza, se puede comparar otro modelo.',
          en: 'Faithfulness measures whether the answer keeps to what the chunks say.[^knowledge-base-evaluation-metrics] Since the search did its part, the first step is to tell the model to use only those texts and to say when a fact is missing. If that isn’t enough, the company can compare another model.',
        },
      },
    ],
  },
  {
    id: 'exam-camping-permit-dashboard',
    type: 'single',
    task: '3.4',
    lesson: 'evaluating-applications',
    prompt: {
      es: 'El servicio de parques de Belice tiene un asistente que tramita permisos para acampar. El tablero del proyecto muestra una sola medida, la tasa de tareas completadas (tasa de finalización de las tareas). ¿Cuál de sus objetivos puede comprobar con ella?',
      en: 'The park service of Belize has an assistant that handles camping permits. The project’s dashboard shows a single measure, the task completion rate. Which of its goals can the service check with it?',
    },
    options: [
      {
        id: 'cost',
        correct: false,
        text: {
          es: 'Que tramitar un permiso cueste menos en el asistente que en la oficina',
          en: 'A lower cost to process a permit in the assistant than at the office',
        },
        why: {
          es: 'Para eso hay que comparar lo que cuesta cada permiso en los dos lugares. En el asistente lo dice el costo por interacción, que se lee junto a medidas de valor como las horas ahorradas.[^gen-ai-lifecycle-operational-excellence-prod-value] La tasa puede subir gracias a un modelo más caro, y entonces cada permiso costaría más.',
          en: 'That means comparing what each permit costs in the two places. For the assistant, cost per interaction says so, and it is read alongside measures of value such as hours saved.[^gen-ai-lifecycle-operational-excellence-prod-value] The rate can go up thanks to a more expensive model, and then each permit would cost more.',
        },
      },
      {
        id: 'productivity',
        correct: false,
        text: {
          es: 'Que cada empleado de la oficina, con ayuda del asistente, revise más solicitudes por hora',
          en: 'More applications reviewed per hour by each office employee who uses the assistant',
        },
        why: {
          es: 'Eso es productividad, y se mide con las solicitudes que revisa cada persona por hora. La tasa mira lo que termina el asistente.',
          en: 'That is productivity, and it is measured by how many applications each person reviews per hour. The rate looks at what the assistant finishes.',
        },
      },
      {
        id: 'completion',
        correct: true,
        text: {
          es: 'Que menos solicitudes hechas al asistente queden a medias y pasen a la oficina',
          en: 'Fewer permits left half done in the assistant and finished at the office',
        },
        why: {
          es: 'La tasa dice qué parte de los permisos empezados en el asistente llega al final sin que una persona tenga que completarlos. La guía del examen la nombra entre las medidas que muestran si una aplicación sirve a los objetivos del negocio.[^aif-c01-domain-3]',
          en: 'The rate says what share of the permits started in the assistant gets to the end without a person having to complete them. The exam guide names it among the measures that show whether an application serves the goals of the business.[^aif-c01-domain-3]',
        },
      },
      {
        id: 'engagement',
        correct: false,
        text: {
          es: 'Que más campistas de este año le pidan al asistente el permiso del próximo',
          en: 'More of this year’s campers asking the assistant for next year’s permit',
        },
        why: {
          es: 'Eso se ve en cuántas personas vuelven a usar el asistente, una de las medidas con que se sigue la participación de los usuarios.[^prod-monitoring-performance] Alguien puede completar su permiso y no volver.',
          en: 'That shows in how many people use the assistant again, one of the measures used to track user engagement.[^prod-monitoring-performance] Someone can complete a permit and never return.',
        },
      },
    ],
  },
]
