import type { ExamQuestion } from '@/lib/content/schema'

/** Practice exam questions about domain 2 of the guide, fundamentals of GenAI. */
export const GENAI_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-proverb-numbers',
    type: 'single',
    task: '2.1',
    lesson: 'tokens-and-embeddings',
    prompt: {
      es: 'Una universidad de Taskent colecciona refranes. Un programa convierte cada refrán en una lista de 512 números, sea corto o largo. Dos refranes que dicen lo mismo con palabras distintas reciben listas muy parecidas. ¿Qué es cada una de esas listas?',
      en: 'A university in Tashkent collects proverbs. A program turns each proverb, short or long, into a list of 512 numbers. Two proverbs that say the same thing in different words get very similar lists. What is each of those lists?',
    },
    options: [
      {
        id: 'embedding',
        correct: true,
        text: {
          es: 'El embedding (incrustación) que resume el significado del refrán',
          en: 'The embedding that sums up the meaning of the proverb',
        },
        why: {
          es: 'Un embedding condensa un texto en un vector para compararlo con otros por lo que significan.[^bedrock-key-terms] Con esas listas, la universidad puede juntar refranes equivalentes aunque no compartan palabras.',
          en: 'An embedding condenses a text into a vector so it can be compared with others by meaning.[^bedrock-key-terms] With those lists, the university can group equivalent proverbs even if they share no words.',
        },
      },
      {
        id: 'token-ids',
        correct: false,
        text: {
          es: 'Los identificadores de los tokens en que se dividió el refrán',
          en: 'The ids of the tokens that the proverb was split into',
        },
        why: {
          es: 'Cada token tiene un número en el vocabulario del modelo, así que un refrán largo daría una lista más larga. Además, esos números solo dicen qué pieza es cada una, sin mostrar cuáles se parecen.[^hugging-face-tokenizers]',
          en: 'Each token has a number in the model’s vocabulary, so a long proverb would give a longer list. Those numbers also say only which piece is which, without showing which ones are alike.[^hugging-face-tokenizers]',
        },
      },
      {
        id: 'next-token-odds',
        correct: false,
        text: {
          es: 'Las probabilidades de cada token que podría seguir al refrán',
          en: 'The probability of each token that could come after the proverb',
        },
        why: {
          es: 'Un modelo de lenguaje calcula esas probabilidades para elegir el token siguiente cuando escribe.[^bedrock-inference-parameters] Dicen cómo puede continuar un texto, y aquí nadie está continuando los refranes.',
          en: 'A language model works out those probabilities to pick the next token when it writes.[^bedrock-inference-parameters] They say how a text may go on, and here nobody is continuing the proverbs.',
        },
      },
      {
        id: 'parameters',
        correct: false,
        text: {
          es: 'Los parámetros que el modelo ajustó al recibir el refrán',
          en: 'The parameters that the model adjusted when it received the proverb',
        },
        why: {
          es: 'Los parámetros son valores del propio modelo y son los mismos para todos los refranes.[^bedrock-key-terms] Convertir un texto en números no entrena el modelo ni los cambia.',
          en: 'Parameters are values of the model itself, and they are the same for every proverb.[^bedrock-key-terms] Turning a text into numbers doesn’t train the model or change them.',
        },
      },
    ],
  },
  {
    id: 'exam-wallpaper-ferns',
    type: 'single',
    task: '2.1',
    lesson: 'foundation-models',
    prompt: {
      es: 'Un taller de Glasgow diseña papel pintado. Quiere escribir «helechos azules sobre fondo crema» y obtener la imagen de un estampado que todavía no existe. El modelo que usa hoy recibe texto y fotos, y responde solo con texto. ¿Qué necesita el taller?',
      en: 'A workshop in Glasgow designs wallpaper. It wants to type “blue ferns on a cream background” and get an image of a pattern that doesn’t exist yet. The model it uses today takes text and photos, and answers only in text. What does the workshop need?',
    },
    options: [
      {
        id: 'diffusion',
        correct: true,
        text: {
          es: 'Un modelo de difusión, que reciba esa misma descripción',
          en: 'A diffusion model that takes that same description',
        },
        why: {
          es: 'Un modelo de difusión parte de ruido y lo quita por pasos, guiado por el prompt, hasta formar una imagen.[^what-is-stable-diffusion] Si el primer estampado no convence, el taller puede pedir otro o cambiar la descripción.',
          en: 'A diffusion model starts from noise and removes it in steps, guided by the prompt, until an image forms.[^what-is-stable-diffusion] If the first pattern isn’t right, the workshop can ask for another or change the description.',
        },
      },
      {
        id: 'same-multimodal',
        correct: false,
        text: {
          es: 'El modelo que ya usa, con una descripción más detallada',
          en: 'The model it already uses, with a more detailed description',
        },
        why: {
          es: 'Ese modelo es multimodal porque recibe texto y fotos, pero solo entrega texto. Con más detalles describiría mejor los helechos y seguiría sin dibujarlos.',
          en: 'That model is multimodal because it takes text and photos, but it only returns text. With more details it would describe the ferns better and still not draw them.',
        },
      },
      {
        id: 'embedding-model',
        correct: false,
        text: {
          es: 'Un modelo de embeddings, que convierta en vector la descripción',
          en: 'An embedding model that turns the description into a vector',
        },
        why: {
          es: 'Ese vector sirve para comparar.[^bedrock-key-terms] Con él, el taller podría buscar el estampado más parecido entre los que ya tiene, pero no saldría uno nuevo.',
          en: 'That vector is for comparing.[^bedrock-key-terms] With it, the workshop could find the most similar pattern among the ones it already has, but no new one would come out.',
        },
      },
      {
        id: 'larger-window',
        correct: false,
        text: {
          es: 'Un modelo de lenguaje con una ventana de contexto más grande',
          en: 'A language model with a larger context window',
        },
        why: {
          es: 'La ventana de contexto dice cuántos tokens puede tener en cuenta un modelo. Agrandarla no cambia lo que entrega, y un modelo de lenguaje entrega texto.',
          en: 'The context window says how many tokens a model can take into account. Making it larger doesn’t change what comes out, and a language model returns text.',
        },
      },
    ],
  },
  {
    id: 'exam-weather-service-jobs',
    type: 'single',
    task: '2.1',
    lesson: 'foundation-models',
    prompt: {
      es: 'Un servicio meteorológico tiene cuatro trabajos pendientes. ¿Para cuál conviene más un modelo de IA generativa?',
      en: 'A weather service has four jobs to do. Which one suits a generative AI model best?',
    },
    options: [
      {
        id: 'plain-notice',
        correct: true,
        text: {
          es: 'Convertir el boletín técnico en un aviso sencillo, en inglés y en español',
          en: 'Turning the technical bulletin into a plain notice in English and Spanish',
        },
        why: {
          es: 'Resumir, traducir y redactar están entre las tareas de un modelo de lenguaje de gran tamaño (LLM).[^what-is-llm] Una persona debe comparar el aviso con el boletín antes de publicarlo, porque un número cambiado puede poner a alguien en peligro.',
          en: 'Summarizing, translating and writing are among the tasks of a large language model (LLM).[^what-is-llm] A person should compare the notice with the bulletin before it goes out, because one changed number can put somebody in danger.',
        },
      },
      {
        id: 'count-hail',
        correct: false,
        text: {
          es: 'Contar en cuántos boletines del mes aparece la palabra «granizo»',
          en: 'Counting how many of the month’s bulletins contain the word “hail”',
        },
        why: {
          es: 'La cuenta tiene un solo resultado correcto, y basta una regla para encontrar la palabra. Para algo así no hace falta un modelo que aprenda de datos.[^when-to-use-machine-learning]',
          en: 'The count has one correct result, and a rule is enough to find the word. A job like that doesn’t need a model that learns from data.[^when-to-use-machine-learning]',
        },
      },
      {
        id: 'rain-tomorrow',
        correct: false,
        text: {
          es: 'Estimar los milímetros de lluvia de mañana con diez años de mediciones diarias',
          en: 'Estimating tomorrow’s millimeters of rain from ten years of daily measurements',
        },
        why: {
          es: 'Predecir un número a partir de datos anteriores es una regresión. Para encontrar patrones en datos con un formato ya definido, AWS recomienda pensar en el ML tradicional, y da como ejemplo el pronóstico de la demanda.[^responsible-ai-type-of-ai]',
          en: 'Predicting a number from past data is regression. For finding patterns in data whose format is already set, AWS suggests traditional ML, and gives demand forecasting as an example.[^responsible-ai-type-of-ai]',
        },
      },
      {
        id: 'group-stations',
        correct: false,
        text: {
          es: 'Formar grupos de estaciones que tengan un clima parecido según sus mediciones',
          en: 'Forming groups of stations that have a similar climate, based on their measurements',
        },
        why: {
          es: 'Eso es agrupación en clústeres (clustering), otra técnica de ML tradicional. El resultado dice qué estaciones se parecen, sin crear ningún contenido nuevo.',
          en: 'That is clustering, another traditional ML technique. The result says which stations are alike, and no new content is created.',
        },
      },
    ],
  },
  {
    id: 'exam-microscope-old-lamp',
    type: 'single',
    task: '2.1',
    lesson: 'foundation-models',
    prompt: {
      es: 'Una fábrica de microscopios hizo el ajuste fino (refinamiento) de un modelo para que conteste dudas sobre el microscopio que vende hoy. Usó 3,000 páginas de manuales. En la evaluación, el modelo explica cómo cambiar una lámpara que ese microscopio no tiene. Un tercio de las páginas viene de los manuales de un microscopio más antiguo, que sí la tenía. ¿En qué etapa del ciclo de vida debe trabajar ahora el equipo?',
      en: 'A microscope maker fine-tuned a model to answer questions about the microscope it sells today. It used 3,000 pages of manuals. During evaluation, the model explains how to change a lamp that this microscope doesn’t have. A third of the pages come from the manuals of an older microscope that did. Which stage of the lifecycle should the team work on now?',
    },
    options: [
      {
        id: 'data-selection',
        correct: true,
        text: {
          es: 'En la selección de datos, para quitar esas páginas y repetir el ajuste fino',
          en: 'Data selection, to remove those pages and repeat the fine-tuning',
        },
        why: {
          es: 'En el ajuste fino, el modelo aprende qué responder a partir de los ejemplos que recibe.[^bedrock-custom-models] Aprendió lo que le mostraron, y un tercio trata de otro microscopio. Después de corregir los datos y ajustarlo otra vez, hay que volver a evaluarlo.',
          en: 'In fine-tuning, the model learns what to answer from the examples it is given.[^bedrock-custom-models] It learned what it was shown, and a third of that is about another microscope. Once the data is corrected and the model is tuned again, it has to be evaluated again.',
        },
      },
      {
        id: 'pre-training',
        correct: false,
        text: {
          es: 'En el entrenamiento previo, para que esas páginas pesen menos en el modelo',
          en: 'Pre-training, so that those pages weigh less in the model',
        },
        why: {
          es: 'Repetir esa etapa sería crear un modelo fundacional desde cero, y eso cuesta millones de dólares.[^what-are-foundation-models] La lámpara antigua llegó con los ejemplos del ajuste fino, y esos los puede corregir la fábrica.',
          en: 'Repeating that stage would mean building a foundation model from scratch, which costs millions of dollars.[^what-are-foundation-models] The old lamp came in with the fine-tuning examples, and the company can correct those.',
        },
      },
      {
        id: 'deployment',
        correct: false,
        text: {
          es: 'En la implementación, para reunir los comentarios de los primeros clientes',
          en: 'Deployment, to collect feedback from the first customers',
        },
        why: {
          es: 'Los comentarios de los clientes ayudan a encontrar fallas que el equipo no conoce. Esta ya la conoce, y publicar el modelo así les llevaría instrucciones equivocadas.',
          en: 'Customer feedback helps to find faults the team doesn’t know about. It already knows about this one, and releasing the model as it is would give customers the wrong instructions.',
        },
      },
      {
        id: 'model-selection',
        correct: false,
        text: {
          es: 'En la selección del modelo, para repetir el ajuste fino con uno que entienda mejor esas páginas',
          en: 'Model selection, to repeat the fine-tuning with one that understands those pages better',
        },
        why: {
          es: 'Cualquier modelo aprendería de los mismos ejemplos. Si entiende mejor esas páginas, explicará mejor una lámpara que el microscopio de hoy no tiene.',
          en: 'Any model would learn from the same examples. If it understands those pages better, it will do a better job of explaining a lamp that today’s microscope doesn’t have.',
        },
      },
    ],
  },
  {
    id: 'exam-complaint-explanation',
    type: 'single',
    task: '2.1',
    lesson: 'tokens-and-embeddings',
    prompt: {
      es: 'Una oficina recibe 90,000 quejas de consumidores al mes. Un modelo lee cada una, de unos 200 tokens, y responde con el departamento que la atiende y una explicación de 400 tokens que nadie usa. Cada token de salida cuesta más que uno de entrada, y la persona espera en la pantalla. ¿Qué cambio baja más el costo y también la espera?',
      en: 'An office receives 90,000 consumer complaints a month. A model reads each one, about 200 tokens long, and answers with the department that handles it and a 400-token explanation that nobody uses. Each output token costs more than an input token, and the person waits at the screen. Which change lowers the cost the most and also shortens the wait?',
    },
    options: [
      {
        id: 'department-only',
        correct: true,
        text: {
          es: 'Pedir al modelo que conteste solo con el departamento',
          en: 'Asking the model to answer with the department only',
        },
        why: {
          es: 'Quita casi toda la salida, que es la parte más larga y más cara de cada solicitud. El largo de la respuesta también cuenta en la espera total.[^bedrock-latency-guide] Antes de cambiarlo, la oficina debe comprobar que el modelo acierta igual con quejas reales.',
          en: 'It removes almost all the output, which is the longest and most expensive part of each request. The length of the answer also counts toward the total wait.[^bedrock-latency-guide] Before switching, the office should check on real complaints that the model is right just as often.',
        },
      },
      {
        id: 'without-greetings',
        correct: false,
        text: {
          es: 'Quitar de cada queja los saludos antes de enviarla',
          en: 'Taking the greetings out of each complaint before sending it',
        },
        why: {
          es: 'Ahorra unos pocos tokens de entrada en cada queja, y esos son los más baratos. Los 400 de la explicación seguirían en cada respuesta.',
          en: 'It saves a few input tokens per complaint, and those are the cheaper ones. The 400 tokens of explanation would still be in every answer.',
        },
      },
      {
        id: 'one-big-request',
        correct: false,
        text: {
          es: 'Juntar las quejas de cada día en una sola solicitud',
          en: 'Sending each day’s complaints in a single request',
        },
        why: {
          es: 'Con el pago por uso de Amazon Bedrock, por ejemplo, se paga por token.[^choosing-generative-ai-service] Al juntar las quejas, el total de tokens sería casi el mismo, y la persona tendría que esperar hasta el final del día.',
          en: 'With on-demand pricing in Amazon Bedrock, for example, you pay per token.[^choosing-generative-ai-service] Putting the complaints together would leave the total almost the same, and the person would have to wait until the end of the day.',
        },
      },
      {
        id: 'bigger-window',
        correct: false,
        text: {
          es: 'Pasar a un modelo con más ventana de contexto',
          en: 'Switching to a model with a larger context window',
        },
        why: {
          es: 'Cada queja y su respuesta suman unos 600 tokens, una cantidad que ya cabe. Una ventana más grande no quita ninguno.',
          en: 'Each complaint and its answer add up to about 600 tokens, which already fit. A larger window doesn’t remove any of them.',
        },
      },
    ],
  },
  {
    id: 'exam-opera-refund-rules',
    type: 'single',
    task: '2.1',
    lesson: 'context-engineering',
    prompt: {
      es: 'El asistente de un teatro de ópera contesta sobre la devolución de entradas. Con cada pregunta, la aplicación le envía las reglas de las últimas ocho temporadas, que caben sin problema. La instrucción le pide usar las más recientes, pero a veces cita unas viejas. ¿Qué cambio de ingeniería de contexto corrige la causa?',
      en: 'The assistant at an opera house answers questions about ticket refunds. With each question, the application sends it the rules of the last eight seasons, which fit with room to spare. The instruction tells it to use the latest ones, but sometimes it quotes old ones. Which context engineering change fixes the cause?',
    },
    options: [
      {
        id: 'current-rules-only',
        correct: true,
        text: {
          es: 'Enviar con cada pregunta solo las reglas de la temporada actual',
          en: 'Sending only the current season’s rules with each question',
        },
        why: {
          es: 'La ingeniería de contexto decide qué información se le muestra al modelo en cada solicitud.[^dev-experimenting-context] Sin las reglas de las siete temporadas pasadas, el modelo no tiene reglas viejas que citar. Alguien tiene que cambiarlas cuando empiece otra temporada.',
          en: 'Context engineering decides what information the model is shown in each request.[^dev-experimenting-context] Without the rules of the seven past seasons, the model has no old ones to quote. Somebody has to change the rules when another season starts.',
        },
      },
      {
        id: 'repeated-instruction',
        correct: false,
        text: {
          es: 'Pedir otra vez al modelo, al final de cada solicitud, que use las reglas de la temporada actual',
          en: 'Telling the model again, at the end of each request, to use the current season’s rules',
        },
        why: {
          es: 'Eso es ingeniería de prompts, porque trabaja en cómo se pide. La instrucción ya era clara, y las reglas de las ocho temporadas seguirían compitiendo por la atención del modelo.[^agentic-ai-lens-agentperf03-bp02]',
          en: 'That is prompt engineering, because it works on how you ask. The instruction was already clear, and the rules of all eight seasons would go on competing for the model’s attention.[^agentic-ai-lens-agentperf03-bp02]',
        },
      },
      {
        id: 'larger-window',
        correct: false,
        text: {
          es: 'Usar un modelo con una ventana de contexto más grande',
          en: 'Using a model with a larger context window',
        },
        why: {
          es: 'Las reglas de las ocho temporadas ya caben. Con más espacio, el modelo tendría delante las mismas reglas viejas.',
          en: 'The rules of all eight seasons already fit. With more space, the model would have the same old rules in front of it.',
        },
      },
      {
        id: 'tune-on-current-season',
        correct: false,
        text: {
          es: 'Ajustar el modelo con preguntas y respuestas sobre la temporada actual',
          en: 'Fine-tuning the model on questions and answers about the current season',
        },
        why: {
          es: 'El ajuste fino cambia el modelo, y la ingeniería de contexto trabaja en lo que el modelo recibe. Las reglas viejas seguirían llegando con cada pregunta, y habría que repetir el ajuste cada temporada.',
          en: 'Fine-tuning changes the model, and context engineering works on what the model receives. The old rules would still arrive with each question, and the tuning would have to be repeated every season.',
        },
      },
    ],
  },
  {
    id: 'exam-marathon-agents',
    type: 'multiple',
    task: '2.1',
    lesson: 'agentic-ai',
    prompt: {
      es: 'Una empresa organiza maratones y contesta los mensajes de los corredores con cuatro agentes de IA. El primero lee cada mensaje y, según el tema, se lo pasa al agente de inscripciones, al de recorridos o al de salud, que contesta por su cuenta. Para saber qué calles están cerradas, el de recorridos consulta la base de datos de la ciudad por medio de un estándar abierto. ¿Qué dos opciones describen este diseño? Elija dos.',
      en: 'A company organizes marathons and uses four AI agents to answer messages from the runners. The first one reads each message and passes it to the entries agent, the route agent or the health agent, depending on the topic, and that agent answers on its own. To find out which streets are closed, the route agent queries the city’s database through an open standard. Which two options describe this design? Choose two.',
    },
    options: [
      {
        id: 'routing',
        correct: true,
        text: {
          es: 'El patrón de enrutamiento, para repartir los mensajes',
          en: 'The routing pattern, to distribute the messages',
        },
        why: {
          es: 'Un agente reconoce el tema de lo que llega y se lo pasa al especialista.[^workflow-for-routing] Si entiende mal el tema, contesta el agente equivocado. Por eso la empresa debe revisar también cómo reparte los mensajes ese primer agente.',
          en: 'One agent works out what each message is about and passes it to the specialist.[^workflow-for-routing] If it gets the topic wrong, the wrong agent answers, so the company should also check how that first agent distributes the messages.',
        },
      },
      {
        id: 'mcp',
        correct: true,
        text: {
          es: 'Model Context Protocol (MCP), para consultar la base de datos',
          en: 'Model Context Protocol (MCP), to query the database',
        },
        why: {
          es: 'MCP es un estándar abierto para conectar agentes con herramientas y datos externos, sin una integración a la medida para cada uno.[^agentic-ai-lens-definitions] Si mañana otro agente necesita los cierres de calle, puede usar la misma conexión.',
          en: 'MCP is an open standard for connecting agents to outside tools and data, without a custom integration for each one.[^agentic-ai-lens-definitions] If another agent needs the street closures tomorrow, it can use the same connection.',
        },
      },
      {
        id: 'parallel',
        correct: false,
        text: {
          es: 'El patrón en paralelo, para repartir los mensajes',
          en: 'The parallel pattern, to distribute the messages',
        },
        why: {
          es: 'En ese patrón, varios agentes trabajan a la vez en partes que no dependen unas de otras, y después un programa junta los resultados.[^workflow-for-parallelization] Aquí cada mensaje va a un solo especialista.',
          en: 'In this pattern, several agents work at the same time on parts that don’t depend on each other, and then a program puts the results together.[^workflow-for-parallelization] Here each message goes to a single specialist.',
        },
      },
      {
        id: 'sequence',
        correct: false,
        text: {
          es: 'El patrón de secuencia, para repartir los mensajes',
          en: 'The sequence pattern, to distribute the messages',
        },
        why: {
          es: 'En una secuencia, los agentes trabajan uno tras otro, y cada uno empieza donde terminó el anterior.[^agentic-ai-lens-agentperf05-bp02] Aquí un mensaje sobre salud nunca pasa por el agente de recorridos.',
          en: 'In a sequence, the agents work one after another, and each one starts where the last one finished.[^agentic-ai-lens-agentperf05-bp02] Here a message about health never goes through the route agent.',
        },
      },
      {
        id: 'a2a',
        correct: false,
        text: {
          es: 'Un protocolo entre agentes (A2A), para consultar la base de datos',
          en: 'An agent-to-agent protocol (A2A), to query the database',
        },
        why: {
          es: 'A2A sirve para que unos agentes colaboren con otros.[^a2a-and-mcp] La base de datos de la ciudad guarda información y contesta consultas, y del otro lado no hay ningún agente.',
          en: 'A2A lets agents work with other agents.[^a2a-and-mcp] The city’s database stores information and answers queries, and there is no agent on the other side.',
        },
      },
    ],
  },
  {
    id: 'exam-tourist-office-promise',
    type: 'single',
    task: '2.2',
    lesson: 'strengths-and-limits',
    prompt: {
      es: 'Una oficina de turismo va a estrenar un asistente basado en un modelo de lenguaje de gran tamaño (LLM), que por ahora no consulta ninguna otra fuente. Para presentarlo, busca una frase que muestre una ventaja de la IA generativa y que prometa algo que el modelo puede cumplir. ¿Cuál debe elegir?',
      en: 'A tourist office is about to launch an assistant built on a large language model (LLM), which doesn’t consult any other source for now. To introduce it, the office wants a sentence that shows an advantage of generative AI and makes a promise the model can keep. Which one should it choose?',
    },
    options: [
      {
        id: 'own-words',
        correct: true,
        text: {
          es: '«Pregunte con sus palabras y el modelo seguirá el hilo de la conversación»',
          en: '“Ask in your own words and the model will follow the conversation”',
        },
        why: {
          es: 'Es la capacidad de conversación, una de las ventajas que nombra la guía del examen.[^aif-c01-domain-2] La frase no dice que cada dato sea cierto, así que la oficina todavía tiene que darle al modelo información al día.',
          en: 'This is the conversational capability, one of the advantages the exam guide names.[^aif-c01-domain-2] The sentence doesn’t say that every fact is true, so the office still has to give the model up-to-date information.',
        },
      },
      {
        id: 'knows-today',
        correct: false,
        text: {
          es: '«Pregunte por los cambios de hoy y el modelo se los contará»',
          en: '“Ask about today’s changes and the model will tell you about them”',
        },
        why: {
          es: 'Lo que aprendió el modelo llega hasta una fecha de corte.[^what-is-retrieval-augmented-generation] Un cambio de hoy solo lo sabe si la aplicación se lo envía con la pregunta.',
          en: 'What the model learned stops at a cut-off date.[^what-is-retrieval-augmented-generation] It only knows about a change made today if the application sends it along with the question.',
        },
      },
      {
        id: 'exact-hours',
        correct: false,
        text: {
          es: '«Pregunte por un museo y el modelo le dará su horario exacto»',
          en: '“Ask about a museum and the model will give you its exact hours”',
        },
        why: {
          es: 'Un LLM puede generar información falsa que suena verosímil, y eso se llama alucinación.[^agentic-ai-lens-definitions] Para dar el horario exacto, el asistente tendría que leerlo en una fuente al día.',
          en: 'An LLM can generate false information that sounds plausible, and that is called a hallucination.[^agentic-ai-lens-definitions] To give the exact hours, the assistant would have to read them in an up-to-date source.',
        },
      },
      {
        id: 'shows-reasoning',
        correct: false,
        text: {
          es: '«Pregunte por qué y el modelo le explicará cómo llegó a su consejo»',
          en: '“Ask why and the model will explain how it reached its advice”',
        },
        why: {
          es: 'Es difícil saber cómo llega uno de estos modelos a una respuesta, y esa es la falta de interpretabilidad.[^what-is-generative-ai] Si alguien le pregunta por qué, el modelo escribe otro texto probable.',
          en: 'It is hard to know how one of these models arrives at an answer, and that is the lack of interpretability.[^what-is-generative-ai] If someone asks it why, the model generates another piece of likely text.',
        },
      },
    ],
  },
  {
    id: 'exam-insulation-points',
    type: 'single',
    task: '2.2',
    lesson: 'strengths-and-limits',
    prompt: {
      es: 'Una fundación de Dunedin ayuda a pagar el aislamiento de las viviendas. Un LLM lee cada formulario y le da puntos según una tabla que fija cuánto vale cada criterio. Un mismo formulario, enviado dos veces, recibió 72 puntos y después 64, y las dos veces el modelo copió bien los datos de la casa. ¿Qué limitación explica la diferencia, y qué le conviene hacer a la fundación?',
      en: 'A foundation in Dunedin helps people pay to insulate their homes. An LLM reads each application and gives it points using a table that sets what each criterion is worth. The same application, sent twice, got 72 points and then 64, and both times the model copied the facts about the house correctly. Which limitation explains the difference, and what should the foundation do?',
    },
    options: [
      {
        id: 'nondeterminism',
        correct: true,
        text: {
          es: 'El no determinismo: calcular los puntos con un programa sin IA',
          en: 'Nondeterminism: work out the points with software that doesn’t use AI',
        },
        why: {
          es: 'Los modelos generativos pueden responder distinto a la misma solicitud.[^nova-micro-lite-pro-overview] Como la tabla ya fija cuánto vale cada criterio, un programa que la aplique da siempre el mismo total. El LLM puede seguir copiando los datos del formulario.',
          en: 'Generative models can answer the same request in different ways.[^nova-micro-lite-pro-overview] Since the table already sets what each criterion is worth, a program that applies it always gives the same total. The LLM can go on copying the facts from the application.',
        },
      },
      {
        id: 'hallucination',
        correct: false,
        text: {
          es: 'Las alucinaciones: comparar cada dato de la casa con el formulario',
          en: 'Hallucinations: compare each fact about the house with the application',
        },
        why: {
          es: 'Una alucinación es información falsa o inventada que suena verosímil.[^agentic-ai-lens-definitions] Comparar los datos con el formulario ayuda a encontrarla, pero aquí están bien copiados y lo que cambia es el puntaje.',
          en: 'A hallucination is false or made-up information that sounds plausible.[^agentic-ai-lens-definitions] Comparing the facts with the application helps to find one, but here they were copied correctly and what changes is the score.',
        },
      },
      {
        id: 'inaccuracy',
        correct: false,
        text: {
          es: 'La inexactitud: corregir en el formulario los datos de la casa',
          en: 'Inaccuracy: correct the facts about the house in the application',
        },
        why: {
          es: 'Al menos uno de los dos puntajes está mal, pero en los datos de la casa no hay nada que corregir. El mismo formulario, enviado otra vez, puede recibir un tercer puntaje.',
          en: 'At least one of the two scores is wrong, but there is nothing to correct in the facts about the house. The same application, sent again, may get a third score.',
        },
      },
      {
        id: 'interpretability',
        correct: false,
        text: {
          es: 'La interpretabilidad: pedir al modelo las razones de cada puntaje',
          en: 'Interpretability: ask the model for its reasons for each score',
        },
        why: {
          es: 'Cuesta saber cómo llegó el modelo a cada número, pero eso no explica por qué son distintos. Sus razones tampoco deciden cuál vale, porque pueden sonar bien y no reflejar lo que influyó en la respuesta.[^unfaithful-explanations-paper]',
          en: 'It is hard to know how the model reached each number, but that doesn’t explain why they differ. Its reasons don’t settle which one is right either, because they can sound good and not reflect what influenced the answer.[^unfaithful-explanations-paper]',
        },
      },
    ],
  },
  {
    id: 'exam-northern-lights-line',
    type: 'multiple',
    task: '2.2',
    lesson: 'choosing-a-model',
    prompt: {
      es: 'Una empresa de Tromsø vende un servicio telefónico que dice si esta noche podrán verse auroras. Quien llama habla con un modelo, que debe empezar a contestar en menos de 2 segundos. Cada llamada dura unos 3 minutos y puede costar hasta 4 centavos. ¿Qué dos datos bastan para descartar un modelo? Elija dos.',
      en: 'A company in Tromsø sells a phone service that says whether the northern lights may be visible tonight. Callers talk to a model, which has to start answering in under 2 seconds. Each call lasts about 3 minutes and can cost up to 4 cents. Which two facts are enough to rule a model out? Choose two.',
    },
    options: [
      {
        id: 'research-license',
        correct: true,
        text: {
          es: 'Su licencia solo permite usarlo para investigar',
          en: 'Its license only allows it to be used for research',
        },
        why: {
          es: 'La empresa cobra por el servicio, y esa licencia no lo permite. Cada modelo tiene la suya, y le toca a quien lo usa comprobar que sirva para su caso.[^jumpstart-model-sources]',
          en: 'The company charges for the service, and that license doesn’t allow it. Each model has its own, and whoever uses the model has to check that it fits their case.[^jumpstart-model-sources]',
        },
      },
      {
        id: 'slow-start',
        correct: true,
        text: {
          es: 'Tarda 5 segundos en empezar cada respuesta',
          en: 'It takes 5 seconds to start each answer',
        },
        why: {
          es: 'La latencia pesa mucho en una conversación de voz, y poco en un informe que nadie espera.[^dev-experimenting-model-selection] Aquí pasa del límite, por buenas que sean las respuestas.',
          en: 'Latency matters a great deal in a voice conversation, and little in a report nobody is waiting for.[^dev-experimenting-model-selection] Here it is over the limit, however good the answers are.',
        },
      },
      {
        id: 'smallest',
        correct: false,
        text: {
          es: 'Es el más pequeño de los tres que ofrece su proveedor',
          en: 'It is the smallest of the three its provider offers',
        },
        why: {
          es: 'Uno más pequeño y rápido puede hacer mejor una tarea concreta que uno grande, si el prompt está bien hecho.[^dev-experimenting-model-selection] La empresa tiene que probarlo con llamadas reales antes de decidir.',
          en: 'A smaller, faster model with a well-made prompt can do better than a large one on a specific task.[^dev-experimenting-model-selection] The company has to test it on real calls before it decides.',
        },
      },
      {
        id: 'pricier',
        correct: false,
        text: {
          es: 'Cuesta 3 centavos por llamada, el triple que otro modelo',
          en: 'It costs 3 cents a call, three times as much as another model',
        },
        why: {
          es: 'Está dentro de los 4 centavos. El precio sirve para elegir entre los modelos que cumplen los requisitos, después de comparar la calidad de sus respuestas.',
          en: 'It is within the 4 cents. Price helps to choose among the models that meet the requirements, after comparing the quality of their answers.',
        },
      },
      {
        id: 'one-hour-window',
        correct: false,
        text: {
          es: 'En su ventana de contexto cabe una hora de conversación',
          en: 'Its context window holds one hour of conversation',
        },
        why: {
          es: 'Las llamadas duran unos 3 minutos, así que sobra espacio. Una ventana más grande no mejoraría el servicio.',
          en: 'Calls last about 3 minutes, so there is space to spare. A larger window wouldn’t improve the service.',
        },
      },
    ],
  },
  {
    id: 'exam-watercolor-subscription',
    type: 'single',
    task: '2.2',
    lesson: 'genai-for-business',
    prompt: {
      es: 'Una tienda de Lyon envía materiales de acuarela por suscripción. Desde que un asistente de IA sugiere extras, cada cliente paga en promedio 30 euros al mes en lugar de 20, pero se queda 6 meses en lugar de 9. ¿Qué métrica muestra si ahora cada cliente deja más dinero en total?',
      en: 'A shop in Lyon sends out watercolor supplies by subscription. Since an AI assistant started suggesting extras, each customer pays an average of 30 euros a month instead of 20, but stays 6 months instead of 9. Which metric shows whether each customer now brings in more money in total?',
    },
    options: [
      {
        id: 'lifetime-value',
        correct: true,
        text: {
          es: 'El valor del cliente en el tiempo',
          en: 'Customer lifetime value',
        },
        why: {
          es: 'Cuenta lo que paga una persona durante toda su relación con la tienda.[^stripe-arpu] Antes eran 20 × 9 = 180 euros y ahora son 30 × 6 = 180. Lo que se gana cada mes se pierde porque los clientes se van antes.',
          en: 'It counts what a person pays over their whole relationship with the shop.[^stripe-arpu] It used to be 20 × 9 = 180 euros and now it is 30 × 6 = 180. What is gained each month is lost because customers leave sooner.',
        },
      },
      {
        id: 'arpu',
        correct: false,
        text: {
          es: 'El ingreso promedio por usuario al mes',
          en: 'Monthly average revenue per user',
        },
        why: {
          es: 'Subió de 20 a 30 euros, pero mira un solo período, en este caso un mes.[^stripe-arpu] No muestra que cada cliente se va tres meses antes.',
          en: 'It rose from 20 to 30 euros, but it looks at a single period, in this case one month.[^stripe-arpu] It doesn’t show that each customer leaves three months sooner.',
        },
      },
      {
        id: 'conversion',
        correct: false,
        text: {
          es: 'La tasa de conversión de los extras',
          en: 'The conversion rate of the extras',
        },
        why: {
          es: 'Es la parte de las personas que da el paso que usted busca, en este caso aceptar un extra.[^nngroup-conversion-rates] Dice si las sugerencias convencen, sin sumar lo que paga cada cliente hasta que se va.',
          en: 'It is the share of people who take the step you want, in this case accepting an extra.[^nngroup-conversion-rates] It says whether the suggestions work, without adding up what each customer pays until they leave.',
        },
      },
      {
        id: 'roi',
        correct: false,
        text: {
          es: 'El retorno de la inversión (ROI)',
          en: 'Return on investment (ROI)',
        },
        why: {
          es: 'El ROI compara lo que se gana con lo que se gasta. Serviría para saber si el asistente vale lo que cuesta, y ese costo no aparece aquí. La tienda pregunta cuánto deja cada cliente.',
          en: 'ROI compares what you gain with what you spend. It would tell the shop whether the assistant is worth its cost, and that cost isn’t given here. The question is how much each customer brings in.',
        },
      },
    ],
  },
  {
    id: 'exam-driving-test-app',
    type: 'single',
    task: '2.3',
    lesson: 'aws-genai-services',
    prompt: {
      es: 'Una empresa de Kigali tiene una aplicación para practicar el examen de conducir. Quiere que un modelo ya entrenado explique cada respuesta, y probar modelos de varias empresas con una misma API. No quiere elegir ni mantener servidores. ¿Con qué servicio de AWS debe empezar?',
      en: 'A company in Kigali has an app for practicing the driving test. It wants a pretrained model to explain each answer, and it wants to try models from several companies through one API. It doesn’t want to choose or maintain servers. Which AWS service should it start with?',
    },
    options: [
      {
        id: 'bedrock',
        correct: true,
        text: { es: 'Amazon Bedrock', en: 'Amazon Bedrock' },
        why: {
          es: 'Da acceso a modelos de varias empresas con una sola API, y AWS maneja los servidores.[^choosing-generative-ai-service] Muchos modelos de texto aceptan el mismo formato de solicitud, así que para comparar dos la empresa cambia sobre todo el nombre del modelo.[^bedrock-converse]',
          en: 'It gives access to models from several companies through a single API, and AWS runs the servers.[^choosing-generative-ai-service] Many text models accept the same request format, so to compare two of them the company mostly changes the name of the model.[^bedrock-converse]',
        },
      },
      {
        id: 'sagemaker-ai',
        correct: false,
        text: { es: 'Amazon SageMaker AI', en: 'Amazon SageMaker AI' },
        why: {
          es: 'Es el servicio para crear, entrenar y poner en marcha modelos propios.[^what-is-sagemaker-ai] Conviene a quien necesita controlar el entrenamiento o las máquinas, y esta empresa quiere evitar ese trabajo.',
          en: 'It is the service for building, training and deploying your own models.[^what-is-sagemaker-ai] It suits those who need control over the training or the machines, and this company wants to avoid that work.',
        },
      },
      {
        id: 'agentcore',
        correct: false,
        text: {
          es: 'Amazon Bedrock AgentCore',
          en: 'Amazon Bedrock AgentCore',
        },
        why: {
          es: 'Sirve para poner agentes en marcha, con identidad, memoria y supervisión.[^agentcore-overview] Explicar una respuesta es una sola solicitud a un modelo, sin herramientas ni pasos que decidir.',
          en: 'It is for running agents, with identity, memory and monitoring.[^agentcore-overview] Explaining an answer is a single request to a model, with no tools and no steps to decide.',
        },
      },
      {
        id: 'quick',
        correct: false,
        text: {
          es: 'AWS Quick (Amazon Quick)',
          en: 'AWS Quick (Amazon Quick)',
        },
        why: {
          es: 'Es una herramienta lista para usar, con la que el personal de una organización consulta sus datos y automatiza tareas.[^what-is-quick] Aquí hace falta un modelo dentro de una aplicación para el público.',
          en: 'It is a ready-made tool that an organization’s staff use to ask about their data and automate tasks.[^what-is-quick] What is needed here is a model inside an app for the public.',
        },
      },
    ],
  },
  {
    id: 'exam-film-distributor-tools',
    type: 'multiple',
    task: '2.3',
    lesson: 'aws-genai-services',
    prompt: {
      es: 'Una distribuidora de cine de Bombay busca dos herramientas listas para usar. Sus vendedores, que no programan, repiten cada lunes los mismos pasos para pedir carteles a la imprenta, y quieren automatizarlos. Sus programadores están ampliando el sistema que alquila las películas a los cines, y quieren agentes que trabajen con ellos en el código. ¿Qué dos opciones les convienen? Elija dos.',
      en: 'A film distributor in Mumbai is looking for two ready-made tools. Its salespeople, who don’t write code, repeat the same steps every Monday to order posters from a print shop, and they want to automate them. Its developers are extending the system that rents films to cinemas, and they want agents that work on the code with them. Which two options suit them? Choose two.',
    },
    options: [
      {
        id: 'quick',
        correct: true,
        text: {
          es: 'AWS Quick (Amazon Quick)',
          en: 'AWS Quick (Amazon Quick)',
        },
        why: {
          es: 'Es para los vendedores: automatiza tareas repetidas sin que tengan que programar, y también contesta preguntas sobre los datos de la empresa.[^what-is-quick] Es el mismo servicio que antes se llamaba Amazon Quick.[^amazon-quick-aws-quick]',
          en: 'This one is for the salespeople: it automates repetitive tasks with no need to write code, and it also answers questions about the company’s data.[^what-is-quick] It is the same service that used to be called Amazon Quick.[^amazon-quick-aws-quick]',
        },
      },
      {
        id: 'kiro',
        correct: true,
        text: { es: 'Kiro', en: 'Kiro' },
        why: {
          es: 'Es para los programadores: Kiro ayuda a crear software y planea una función con sus requisitos, su diseño y sus tareas.[^kiro-docs] Ellos revisan el código antes de aceptarlo.',
          en: 'This one is for the developers: Kiro helps to build software, and it plans a feature with its requirements, design and tasks.[^kiro-docs] They review the code before they accept it.',
        },
      },
      {
        id: 'strands',
        correct: false,
        text: { es: 'Strands Agents', en: 'Strands Agents' },
        why: {
          es: 'Es un conjunto de herramientas de código abierto para programar agentes propios.[^strands-agents] La distribuidora tendría que escribir y mantener un agente, y busca algo que ya esté hecho.',
          en: 'It is an open source toolkit for coding your own agents.[^strands-agents] The distributor would have to write and look after an agent, and it wants something that already exists.',
        },
      },
      {
        id: 'agentcore',
        correct: false,
        text: {
          es: 'Amazon Bedrock AgentCore',
          en: 'Amazon Bedrock AgentCore',
        },
        why: {
          es: 'Pone en marcha los agentes de una organización y muestra qué hacen en cada paso.[^agentcore-overview] Serviría si la distribuidora tuviera un agente propio que ofrecer a mucha gente.',
          en: 'It runs an organization’s agents and shows what they do at each step.[^agentcore-overview] It would help if the distributor had an agent of its own to offer to many people.',
        },
      },
      {
        id: 'jumpstart',
        correct: false,
        text: { es: 'SageMaker JumpStart', en: 'SageMaker JumpStart' },
        why: {
          es: 'Ofrece modelos ya entrenados que un equipo puede ajustar y poner en marcha en SageMaker AI.[^sagemaker-studio-jumpstart] Aquí nadie pidió un modelo que haya que instalar y cuidar.',
          en: 'It offers pretrained models that a team can tune and deploy in SageMaker AI.[^sagemaker-studio-jumpstart] Nobody here asked for a model that has to be set up and looked after.',
        },
      },
    ],
  },
  {
    id: 'exam-map-publisher-chat',
    type: 'single',
    task: '2.3',
    lesson: 'aws-genai-services',
    prompt: {
      es: 'Una editorial de mapas quiere un chat que conteste dudas de sus lectores. Ya eligió un modelo de Amazon Bedrock, con pago por uso (on-demand). ¿Qué puede esperar de esa decisión?',
      en: 'A map publisher wants a chat that answers its readers’ questions. It has chosen a model in Amazon Bedrock, with on-demand pricing. What can it expect from that decision?',
    },
    options: [
      {
        id: 'start-soon',
        correct: true,
        text: {
          es: 'Abrir pronto el chat y pagar más por el modelo cuando lo usen más lectores',
          en: 'To open the chat soon and pay more for the model when more readers use it',
        },
        why: {
          es: 'En Bedrock no hay infraestructura que manejar y, con el pago por uso, el modelo no cuesta nada mientras nadie lo usa.[^choosing-generative-ai-service] Son dos de las ventajas que nombra la guía del examen: la reducción de las barreras de entrada y la rentabilidad.[^aif-c01-domain-2]',
          en: 'In Bedrock there is no infrastructure to manage and, with on-demand pricing, the model costs nothing while nobody uses it.[^choosing-generative-ai-service] Those are two of the advantages the exam guide names: a lower barrier to entry and cost-effectiveness.[^aif-c01-domain-2]',
        },
      },
      {
        id: 'same-each-month',
        correct: false,
        text: {
          es: 'Abrir pronto el chat y pagar lo mismo por el modelo cada mes, lo usen pocos lectores o muchos',
          en: 'To open the chat soon and pay the same for the model each month, whether few readers use it or many',
        },
        why: {
          es: 'Un costo fijo es lo que se paga al reservar capacidad con Provisioned Throughput.[^bedrock-provisioned-throughput] Con el pago por uso, la cuenta sube y baja con los tokens de cada mes.',
          en: 'A fixed cost is what you pay when you reserve capacity with Provisioned Throughput.[^bedrock-provisioned-throughput] With on-demand pricing, the bill goes up and down with each month’s tokens.',
        },
      },
      {
        id: 'no-review',
        correct: false,
        text: {
          es: 'Dejar en manos de AWS la revisión de lo que el chat contesta a los lectores',
          en: 'To let AWS review the answers that the chat gives the publisher’s readers',
        },
        why: {
          es: 'AWS protege la infraestructura que hace funcionar sus servicios.[^aws-shared-responsibility] Lo que el chat dice de un mapa es asunto de la editorial, que es quien puede notar el error.',
          en: 'AWS protects the infrastructure that runs its services.[^aws-shared-responsibility] What the chat says about a map is up to the publisher, which is the one that can spot the mistake.',
        },
      },
      {
        id: 'learns-maps',
        correct: false,
        text: {
          es: 'Tener un modelo que conoce mejor los mapas con cada pregunta que contesta',
          en: 'To have a model that knows the maps better with each question it answers',
        },
        why: {
          es: 'Contestar preguntas no entrena el modelo, que aprendió de datos fijos, con una fecha de corte.[^what-is-retrieval-augmented-generation] Para que hable de esos mapas, la aplicación tiene que darle la información en cada solicitud.',
          en: 'Answering questions doesn’t train the model, which learned from fixed data with a cut-off date.[^what-is-retrieval-augmented-generation] For it to talk about those maps, the application has to give it the information in each request.',
        },
      },
    ],
  },
  {
    id: 'exam-pension-fund-evidence',
    type: 'single',
    task: '2.3',
    lesson: 'aws-genai-services',
    prompt: {
      es: 'Un fondo de pensiones usa Amazon Bedrock para resumir las consultas de sus afiliados. Una auditora le pide pruebas de cuatro cosas. ¿Cuál puede demostrar el fondo con un informe de auditoría que descargue de AWS Artifact?',
      en: 'A pension fund uses Amazon Bedrock to summarize its members’ inquiries. An auditor asks it for evidence of four things. Which one can the fund prove with an audit report it downloads from AWS Artifact?',
    },
    options: [
      {
        id: 'data-centers',
        correct: true,
        text: {
          es: 'Que se controla la entrada a los centros de datos que usa Bedrock',
          en: 'That entry to the data centers Bedrock uses is controlled',
        },
        why: {
          es: 'Las instalaciones son parte de la infraestructura que protege AWS.[^aws-shared-responsibility] Auditores externos revisan esos controles, y el fondo puede descargar sus informes en AWS Artifact.[^bedrock-compliance]',
          en: 'The facilities are part of the infrastructure that AWS protects.[^aws-shared-responsibility] Outside auditors review those controls, and the fund can download their reports from AWS Artifact.[^bedrock-compliance]',
        },
      },
      {
        id: 'who-reads',
        correct: false,
        text: {
          es: 'Que solo el personal autorizado del fondo puede leer los resúmenes hechos en Bedrock',
          en: 'That only the fund’s authorized staff can read the summaries made in Bedrock',
        },
        why: {
          es: 'Cada cliente configura la seguridad de los servicios que usa y decide quién ve su contenido.[^bedrock-data-protection] La prueba está en los permisos que dio el fondo.',
          en: 'Each customer sets up the security of the services it uses and decides who sees its content.[^bedrock-data-protection] The evidence is in the permissions the fund has given.',
        },
      },
      {
        id: 'faithful-summaries',
        correct: false,
        text: {
          es: 'Que los resúmenes hechos en Bedrock dicen lo mismo que las consultas',
          en: 'That the summaries made in Bedrock say the same thing as the inquiries',
        },
        why: {
          es: 'Un informe sobre AWS trata de la infraestructura que AWS protege,[^aws-shared-responsibility] y no de lo que escribe la aplicación del fondo. Para demostrarlo, alguien tiene que comparar una muestra de resúmenes con sus consultas.',
          en: 'A report on AWS covers the infrastructure that AWS protects,[^aws-shared-responsibility] and not what the fund’s application writes. To prove this, someone has to compare a sample of summaries with their inquiries.',
        },
      },
      {
        id: 'lawful-use',
        correct: false,
        text: {
          es: 'Que la ley permite enviar a Bedrock los datos de los afiliados',
          en: 'That the law allows the members’ data to be sent to Bedrock',
        },
        why: {
          es: 'Lo que le toca cumplir a cada cliente depende de sus datos, de sus objetivos y de las leyes que se le aplican.[^bedrock-compliance] El fondo tiene que estudiar su propio caso.',
          en: 'What each customer has to comply with depends on its data, its objectives and the laws that apply to it.[^bedrock-compliance] The fund has to look into its own case.',
        },
      },
    ],
  },
  {
    id: 'exam-reserve-capacity-teams',
    type: 'single',
    task: '2.3',
    lesson: 'genai-costs',
    prompt: {
      es: 'Cuatro equipos usan un mismo modelo de Amazon Bedrock con pago por uso. El modelo también se ofrece con rendimiento aprovisionado (Provisioned Throughput). ¿Qué equipo tiene la mejor razón para pensar en ese cambio?',
      en: 'Four teams use the same Amazon Bedrock model with on-demand pricing. The model is also offered with Provisioned Throughput. Which team has the best reason to consider switching to it?',
    },
    options: [
      {
        id: 'steady-help-line',
        correct: true,
        text: {
          es: 'Una línea de ayuda a conductores, con unas 9,000 solicitudes cada hora, de día y de noche',
          en: 'A drivers’ help line, with about 9,000 requests every hour, day and night',
        },
        why: {
          es: 'Se paga un precio fijo por hora por una cantidad de trabajo.[^bedrock-provisioned-throughput] Con un uso alto y parejo, esa capacidad casi nunca queda vacía. Falta comparar el precio fijo con lo que la línea paga hoy por los tokens.',
          en: 'You pay a fixed hourly price for a certain amount of work.[^bedrock-provisioned-throughput] With high, steady use, that capacity is almost never empty. The next step is to compare the fixed price with what the help line pays for tokens today.',
        },
      },
      {
        id: 'record-store',
        correct: false,
        text: {
          es: 'Una tienda de discos, con unas 100 solicitudes por hora y picos de 9,000 que nadie puede prever',
          en: 'A record store, with about 100 requests an hour and peaks of 9,000 that nobody can predict',
        },
        why: {
          es: 'La tienda pagaría la capacidad también en las horas en que casi nadie pregunta. El pago por uso va bien con un tráfico variable, porque las horas sin solicitudes no cuestan nada.[^choosing-generative-ai-service]',
          en: 'The store would also pay for the capacity in the hours when hardly anyone asks. On-demand pricing suits variable traffic, because the hours with no requests cost nothing.[^choosing-generative-ai-service]',
        },
      },
      {
        id: 'ship-registry',
        correct: false,
        text: {
          es: 'Un registro de barcos, con 200,000 fichas por resumir y un mes entero para entregarlas',
          en: 'A ship registry, with 200,000 records to summarize and a whole month to deliver them',
        },
        why: {
          es: 'Nadie espera esas respuestas en el momento, así que le conviene la inferencia por lotes (batch). En los modelos que la ofrecen cuesta menos por token que el pago por uso.[^bedrock-pricing]',
          en: 'Nobody is waiting for those answers, so batch inference suits it better. On the models that offer it, each token costs less than with on-demand pricing.[^bedrock-pricing]',
        },
      },
      {
        id: 'tax-office',
        correct: false,
        text: {
          es: 'Una oficina de impuestos, con unas 40 solicitudes al día, que empiezan con las mismas reglas',
          en: 'A tax office, with about 40 requests a day, which all start with the same rules',
        },
        why: {
          es: 'Unas reglas que se repiten hacen pensar en el almacenamiento en caché de prompts (prompt caching), que ayuda si el modelo lo admite y las solicitudes llegan seguidas.[^bedrock-prompt-caching] Con 40 al día, la capacidad reservada estaría vacía casi todo el tiempo.',
          en: 'Rules that repeat point to prompt caching, which helps if the model supports it and the requests come close together.[^bedrock-prompt-caching] With 40 a day, the reserved capacity would sit empty almost all the time.',
        },
      },
    ],
  },
]
