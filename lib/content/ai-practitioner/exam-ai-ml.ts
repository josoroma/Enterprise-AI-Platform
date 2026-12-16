import type { ExamQuestion } from '@/lib/content/schema'

/** The practice exam's questions about the area "Fundamentals of AI and ML". */
export const AI_ML_QUESTIONS: ExamQuestion[] = [
  {
    id: 'exam-salmon-farm-grant',
    type: 'single',
    task: '1.1',
    lesson: 'what-is-ai',
    prompt: {
      es: 'Una granja de salmones pide una ayuda pública que paga programas hechos con machine learning (ML). Ya tiene cuatro programas de IA. ¿Cuál queda fuera de la ayuda?',
      en: 'A salmon farm is applying for a public grant that pays for programs made with machine learning (ML). It already has four AI programs. Which one doesn’t qualify for the grant?',
    },
    options: [
      {
        id: 'biologist-rules',
        correct: true,
        text: {
          es: 'El que aconseja cuándo trasladar los peces, según las reglas que escribió una bióloga',
          en: 'The one that advises when to move the fish, following rules that a biologist wrote',
        },
        why: {
          es: 'Es IA, porque imita el criterio de una experta, pero no aprendió de ejemplos. AWS cuenta los sistemas de reglas entre los métodos de la IA y aclara que no toda la IA es machine learning.[^ai-vs-machine-learning]',
          en: 'It is AI, because it imitates an expert’s judgment, but it didn’t learn from examples. AWS counts rule-based systems among the methods of AI, and says that not all AI is machine learning.[^ai-vs-machine-learning]',
        },
      },
      {
        id: 'wound-photos',
        correct: false,
        text: {
          es: 'El que busca heridas en las fotos de los peces con una red neuronal de muchas capas',
          en: 'The one that looks for wounds in photos of the fish with a neural network of many layers',
        },
        why: {
          es: 'Una red de muchas capas es aprendizaje profundo, que es una parte del machine learning.[^what-is-deep-learning] El programa aprendió de fotos a reconocer una herida.',
          en: 'A network of many layers is deep learning, which is a part of machine learning.[^what-is-deep-learning] The program learned from photos what a wound looks like.',
        },
      },
      {
        id: 'daily-report',
        correct: false,
        text: {
          es: 'El que redacta el informe diario de cada jaula con un modelo de lenguaje de gran tamaño (LLM)',
          en: 'The one that writes the daily report on each cage with a large language model (LLM)',
        },
        why: {
          es: 'Crear textos nuevos es IA generativa, y AWS la describe como una forma muy avanzada de aprendizaje profundo.[^what-is-ai] Por eso también es machine learning.',
          en: 'Creating new text is generative AI, which AWS describes as a very advanced form of deep learning.[^what-is-ai] That makes it machine learning too.',
        },
      },
      {
        id: 'feed-goal',
        correct: false,
        text: {
          es: 'El que recibe la meta de reponer el alimento y elige los pasos con un modelo de lenguaje de gran tamaño (LLM)',
          en: 'The one that is given the goal of restocking the feed and chooses the steps with a large language model (LLM)',
        },
        why: {
          es: '«Agéntico» dice cómo trabaja un sistema: persigue una meta y decide los pasos.[^what-is-agentic-ai] El LLM con el que decide aprendió de una enorme cantidad de texto, así que el programa usa machine learning.',
          en: '“Agentic” says how a system works: it pursues a goal and decides the steps.[^what-is-agentic-ai] The LLM it decides with learned from an enormous amount of text, so the program uses machine learning.',
        },
      },
    ],
  },
  {
    id: 'exam-sawmill-log-photos',
    type: 'single',
    task: '1.1',
    lesson: 'training-inference-and-fit',
    prompt: {
      es: 'Un aserradero de Finlandia prueba un modelo que reconoce la especie de un tronco en una foto. Acierta en 99 de cada 100 fotos de su entrenamiento y en 71 de cada 100 de las que se apartaron para evaluarlo. ¿Qué problema tiene el modelo, y qué conviene hacer?',
      en: 'A sawmill in Finland is testing a model that recognizes the species of a log from a photo. It gets 99 of every 100 training photos right, and 71 of every 100 that were set aside to evaluate it. What is wrong with the model, and what should the sawmill do?',
    },
    options: [
      {
        id: 'overfit-varied-photos',
        correct: true,
        text: {
          es: 'Sobreajuste: entrenarlo con más fotos, y más variadas',
          en: 'Overfitting: train it on more photos, and more varied ones',
        },
        why: {
          es: 'La distancia entre 99 y 71 es la señal: el modelo memorizó detalles de sus fotos que otros troncos no tienen. Con más ejemplos, y más distintos entre sí, suele reconocer mejor los casos nuevos.[^what-is-overfitting]',
          en: 'The gap between 99 and 71 is the sign: the model memorized details of its photos that other logs don’t have. With more examples, and a wider range of them, it usually does better on new cases.[^what-is-overfitting]',
        },
      },
      {
        id: 'overfit-same-photos',
        correct: false,
        text: {
          es: 'Sobreajuste: entrenarlo más tiempo con las mismas fotos',
          en: 'Overfitting: train it for longer on the same photos',
        },
        why: {
          es: 'El diagnóstico es correcto, pero repasar las mismas fotos no le muestra ningún tronco distinto. Incluso puede empeorarlo: una forma de evitar el sobreajuste es detener antes el entrenamiento.[^what-is-overfitting]',
          en: 'The diagnosis is right, but going over the same photos shows it no different logs. It can even make things worse: one way to prevent overfitting is to stop training earlier.[^what-is-overfitting]',
        },
      },
      {
        id: 'underfit-varied-photos',
        correct: false,
        text: {
          es: 'Infraajuste: entrenarlo con más fotos, y más variadas',
          en: 'Underfitting: train it on more photos, and more varied ones',
        },
        why: {
          es: 'Más fotos ayudarían, pero el problema tiene otro nombre. Un modelo con infraajuste falla hasta con las fotos de su entrenamiento,[^ml-model-fit] y este acierta en 99 de cada 100.',
          en: 'More photos would help, but the problem has another name. A model that underfits gets even its training photos wrong,[^ml-model-fit] and this one gets 99 of every 100 right.',
        },
      },
      {
        id: 'underfit-same-photos',
        correct: false,
        text: {
          es: 'Infraajuste: entrenarlo más tiempo con las mismas fotos',
          en: 'Underfitting: train it for longer on the same photos',
        },
        why: {
          es: 'Repasar los mismos ejemplos ayuda a un modelo que todavía falla con ellos.[^what-is-overfitting] Este casi no falla con los suyos. Donde falla es en las fotos apartadas. Como no las había visto, muestran mejor cómo le irá con los troncos de mañana.[^ml-splitting-data]',
          en: 'Going over the same examples helps a model that still gets them wrong.[^what-is-overfitting] This one gets very few of its own wrong. Where it fails is on the photos set aside. It had never seen them, so they are a better sign of how it will do with tomorrow’s logs.[^ml-splitting-data]',
        },
      },
    ],
  },
  {
    id: 'exam-land-survey-jobs',
    type: 'single',
    task: '1.1',
    lesson: 'running-a-model',
    prompt: {
      es: 'Una empresa de topografía de Namibia tiene cuatro trabajos, cada uno con su modelo ya entrenado. ¿Para cuál conviene la inferencia asincrónica?',
      en: 'A land surveying company in Namibia has four jobs, each with its own trained model. Which one suits asynchronous inference?',
    },
    options: [
      {
        id: 'slow-maps',
        correct: true,
        text: {
          es: 'Un mapa que tarda 12 minutos en hacerse: cada equipo lo pide al terminar un terreno y lo usa ese mismo día',
          en: 'A map that takes 12 minutes to make: each crew asks for one after finishing a site and uses it that day',
        },
        why: {
          es: 'Cada solicitud tarda minutos, llega por su cuenta y puede esperar. La inferencia asincrónica la pone en una cola, la procesa y guarda el resultado para que el equipo lo recoja.[^sagemaker-async-inference]',
          en: 'Each request takes minutes, arrives on its own and can wait. Asynchronous inference puts it in a queue, processes it and stores the result for the crew to pick up.[^sagemaker-async-inference]',
        },
      },
      {
        id: 'photo-archive',
        correct: false,
        text: {
          es: 'Las fotos aéreas de 1998 a 2020, que ya están todas reunidas y que hay que clasificar durante el fin de semana',
          en: 'The aerial photos from 1998 to 2020, which are all in one place and have to be classified over the weekend',
        },
        why: {
          es: 'Aquí el resultado también llega después, pero todos los casos están reunidos desde el principio. Conviene la inferencia por lotes, que los procesa juntos y no necesita un punto de conexión abierto.[^sagemaker-batch-transform]',
          en: 'Here too the result comes later, but all the cases are there from the start. Batch inference fits, because it processes them together and doesn’t need an open endpoint.[^sagemaker-batch-transform]',
        },
      },
      {
        id: 'excavator-slope',
        correct: false,
        text: {
          es: 'La pendiente del terreno, que el conductor de una excavadora consulta sin parar mientras trabaja',
          en: 'The slope of the ground, which an excavator driver checks constantly while working',
        },
        why: {
          es: 'Una persona espera cada respuesta y las solicitudes no paran. Conviene la inferencia en tiempo real, con un punto de conexión siempre listo.[^sagemaker-inference-options]',
          en: 'Someone is waiting for each answer, and the requests never stop. Real-time inference fits, with an endpoint that is always ready.[^sagemaker-inference-options]',
        },
      },
      {
        id: 'few-estimates',
        correct: false,
        text: {
          es: 'Un cálculo corto de los días que tomará un encargo, que la oficina pide unas pocas veces al mes',
          en: 'A quick estimate of the days a job will take, which the office asks for a few times a month',
        },
        why: {
          es: 'Son pocas solicitudes, cortas y sin horario. Conviene la inferencia sin servidor, en la que no se pagan las horas sin solicitudes.[^sagemaker-inference-options]',
          en: 'There are few requests, they are short, and they come at no set time. Serverless inference fits, because the hours with no requests cost nothing.[^sagemaker-inference-options]',
        },
      },
    ],
  },
  {
    id: 'exam-phone-line-groups',
    type: 'multiple',
    task: '1.1',
    lesson: 'learning-from-data',
    prompt: {
      es: 'Una compañía de teléfonos tiene una tabla con los minutos, los mensajes y las recargas de cada una de sus 40,000 líneas. Quiere descubrir qué tipos de uso hay, y nadie los ha definido. ¿Qué dos afirmaciones son correctas? Elija dos.',
      en: 'A phone company has a table with the minutes, messages and top-ups of each of its 40,000 lines. It wants to find out what usage patterns there are, and nobody has defined them. Which two statements are correct? Choose two.',
    },
    options: [
      {
        id: 'structured',
        correct: true,
        text: {
          es: 'Son datos estructurados, porque caben en filas y columnas.',
          en: 'The data is structured, because it fits in rows and columns.',
        },
        why: {
          es: 'Cada línea de teléfono es una fila, con las mismas tres columnas que las demás: minutos, mensajes y recargas. Esa forma fija es lo que hace estructurados a los datos.[^structured-vs-unstructured-data]',
          en: 'Each phone line is a row, with the same three columns as the rest: minutes, messages and top-ups. That fixed form is what makes the data structured.[^structured-vs-unstructured-data]',
        },
      },
      {
        id: 'unsupervised',
        correct: true,
        text: {
          es: 'Conviene el aprendizaje no supervisado, porque los grupos aún no se conocen.',
          en: 'Unsupervised learning fits, because the groups aren’t known yet.',
        },
        why: {
          es: 'Los datos no traen la respuesta, así que el algoritmo busca por su cuenta qué líneas se parecen.[^supervised-vs-unsupervised] Después una persona mira cada grupo y decide cómo llamarlo.',
          en: 'The data doesn’t come with the answer, so the algorithm works out on its own which lines are alike.[^supervised-vs-unsupervised] Afterward, a person looks at each group and decides what to call it.',
        },
      },
      {
        id: 'labeled',
        correct: false,
        text: {
          es: 'Son datos etiquetados, porque cada columna de la tabla tiene un título.',
          en: 'The data is labeled, because each column of the table has a heading.',
        },
        why: {
          es: 'El título dice qué mide la columna. Una etiqueta sería la respuesta que el modelo debe aprender,[^what-is-data-labeling] como «línea de oficina» al lado de cada una, y eso es lo que falta.',
          en: 'The heading says what the column measures. A label would be the answer the model has to learn,[^what-is-data-labeling] such as “office line” next to each one, and that is what’s missing.',
        },
      },
      {
        id: 'unstructured',
        correct: false,
        text: {
          es: 'Son datos no estructurados, porque nadie los ha clasificado todavía.',
          en: 'The data is unstructured, because nobody has classified it yet.',
        },
        why: {
          es: 'Que falten etiquetas no cambia la forma de los datos. Serían no estructurados si la compañía partiera de las grabaciones de las llamadas.',
          en: 'Missing labels don’t change the form of the data. It would be unstructured if the company started from recordings of the calls.',
        },
      },
      {
        id: 'supervised',
        correct: false,
        text: {
          es: 'Conviene el aprendizaje supervisado, porque alguien revisará los grupos.',
          en: 'Supervised learning fits, because someone will review the groups.',
        },
        why: {
          es: '«Supervisado» quiere decir que los ejemplos traen la respuesta antes de entrenar. Una persona puede revisar los resultados de cualquier forma de aprendizaje.',
          en: '“Supervised” means that the examples come with the answer before training. A person can review the results of any kind of learning.',
        },
      },
      {
        id: 'reinforcement',
        correct: false,
        text: {
          es: 'Conviene el aprendizaje por refuerzo, porque el algoritmo prueba varias agrupaciones.',
          en: 'Reinforcement learning fits, because the algorithm tries out several groupings.',
        },
        why: {
          es: 'En el aprendizaje por refuerzo, el programa prueba acciones y recibe una recompensa o un castigo según el resultado.[^what-is-reinforcement-learning] Aquí nadie premia nada: hay una tabla, y la compañía busca líneas parecidas.',
          en: 'In reinforcement learning, the program tries actions and gets a reward or a penalty depending on the result.[^what-is-reinforcement-learning] Nobody rewards anything here: there is a table, and the company is looking for lines that are alike.',
        },
      },
    ],
  },
  {
    id: 'exam-cable-car-two-tasks',
    type: 'single',
    task: '1.2',
    lesson: 'when-to-use-ai',
    prompt: {
      es: 'La empresa de un teleférico de Suiza tiene dos tareas. Una es detenerlo cuando el viento llega al límite que fija la norma de seguridad. La otra es elegir qué 20 de sus 300 cabinas mira el equipo cada noche, además de la revisión mensual que deben pasar todas. Hay diez años de registros de averías. ¿Para qué conviene usar un modelo de ML?',
      en: 'The company that runs a cable car in Switzerland has two tasks. One is to stop it when the wind reaches the limit set by the safety standard. The other is to choose which 20 of its 300 cabins the crew looks at each night, on top of the monthly inspection required for all of them. There are ten years of breakdown records. What should the company use an ML model for?',
    },
    options: [
      {
        id: 'cabins-only',
        correct: true,
        text: {
          es: 'Solo para elegir las cabinas',
          en: 'Only to choose the cabins',
        },
        why: {
          es: 'Qué cabina va a fallar depende de muchas cosas a la vez, y ahí el modelo ayuda al equipo a decidir cuáles mirar. Comparar el viento con un límite tiene una sola respuesta correcta, y para eso basta una regla.[^when-to-use-machine-learning]',
          en: 'Which cabin will fail depends on many things at once, and there the model helps the crew decide which ones to look at. Comparing the wind with a limit has one right answer, and a rule is enough for that.[^when-to-use-machine-learning]',
        },
      },
      {
        id: 'wind-only',
        correct: false,
        text: {
          es: 'Solo para detener el teleférico',
          en: 'Only to stop the cable car',
        },
        why: {
          es: 'Es al revés. La norma ya dice cuándo detenerse, y una predicción podría hacerlo tarde. En cambio, a una persona le costaría mucho repasar cada noche diez años de averías de 300 cabinas.',
          en: 'It’s the other way around. The standard already says when to stop, and a prediction could come too late. What would be hard for a person is going over ten years of breakdowns in 300 cabins every night.',
        },
      },
      {
        id: 'both-tasks',
        correct: false,
        text: {
          es: 'Para las dos tareas',
          en: 'For both tasks',
        },
        why: {
          es: 'Los registros de averías no dicen nada del viento. Con otros datos tampoco haría falta un modelo, porque lo mejor que podría hacer es repetir lo que ya dice la norma.',
          en: 'The breakdown records say nothing about the wind. With other data, a model still wouldn’t be needed: the best it could do is repeat what the standard already says.',
        },
      },
      {
        id: 'neither-task',
        correct: false,
        text: {
          es: 'Para ninguna de las dos tareas',
          en: 'For neither task',
        },
        why: {
          es: 'Una predicción puede fallar, y por eso todas las cabinas siguen pasando la revisión mensual. Cada noche, el modelo ayuda a alguien a decidir, que es una de las formas de aportar valor que nombra la guía del examen.[^aif-c01-domain-1]',
          en: 'A prediction can be wrong, which is why every cabin still gets its monthly inspection. Each night the model helps someone decide, and that is one of the ways of adding value that the exam guide names.[^aif-c01-domain-1]',
        },
      },
    ],
  },
  {
    id: 'exam-donated-clothes-code',
    type: 'single',
    task: '1.2',
    lesson: 'when-to-use-ai',
    prompt: {
      es: 'Una organización de Lituania recibe ropa donada. Tiene un registro de 50,000 bolsas, con el peso, el tipo de tela y el código que le puso una voluntaria a cada una: 1 para vender, 2 para reciclar y 3 para enviar a otro país. Quiere un modelo que proponga el código de cada bolsa nueva. ¿Qué técnica necesita?',
      en: 'An organization in Lithuania receives donated clothes. It has a record of 50,000 bags, with the weight, the type of fabric and the code a volunteer gave each one: 1 to sell, 2 to recycle and 3 to send abroad. It wants a model that suggests the code for each new bag. Which technique does it need?',
    },
    options: [
      {
        id: 'classification',
        correct: true,
        text: {
          es: 'Clasificación, porque a cada bolsa le toca uno de tres códigos',
          en: 'Classification, because each bag gets one of three codes',
        },
        why: {
          es: 'Vender, reciclar y enviar son tres categorías definidas de antemano, y cada ejemplo trae la suya. Cuando la respuesta es una categoría, el problema es de clasificación.[^sagemaker-algorithm-types]',
          en: 'Selling, recycling and sending abroad are three categories defined beforehand, and each example comes with its own. When the answer is a category, the problem is classification.[^sagemaker-algorithm-types]',
        },
      },
      {
        id: 'regression-number',
        correct: false,
        text: {
          es: 'Regresión, porque el código que hay que predecir es un número',
          en: 'Regression, because the code it has to predict is a number',
        },
        why: {
          es: 'El número solo sirve de nombre: el promedio de 1 y 3 es 2, pero reciclar no está a medio camino entre vender y enviar a otro país. La regresión predice cantidades,[^sagemaker-algorithm-types] como cuántos kilos de ropa llegarán mañana.',
          en: 'The number is only a name: the average of 1 and 3 is 2, but recycling isn’t halfway between selling and sending abroad. Regression predicts quantities,[^sagemaker-algorithm-types] such as how many kilos of clothes will arrive tomorrow.',
        },
      },
      {
        id: 'regression-weight',
        correct: false,
        text: {
          es: 'Regresión, porque el peso que recibe el modelo es una cantidad',
          en: 'Regression, because the weight the model receives is a quantity',
        },
        why: {
          es: 'La técnica se elige por lo que debe salir, y el peso es lo que entra. Un modelo de clasificación también puede recibir pesos, medidas o precios.',
          en: 'The technique is chosen by what has to come out, and the weight is what goes in. A classification model can also receive weights, measurements or prices.',
        },
      },
      {
        id: 'clustering',
        correct: false,
        text: {
          es: 'Agrupación en clústeres, porque las bolsas quedan en tres grupos',
          en: 'Clustering, because the bags end up in three groups',
        },
        why: {
          es: 'Esa técnica busca grupos que nadie ha definido y no usaría los códigos de la voluntaria. Las bolsas quedarían juntas por su peso o su tela, quizá con destinos distintos en un mismo grupo.',
          en: 'That technique looks for groups nobody has defined, and it wouldn’t use the volunteer’s codes. The bags would end up together by weight or fabric, perhaps with different destinations in one group.',
        },
      },
    ],
  },
  {
    id: 'exam-phone-maker-claims',
    type: 'multiple',
    task: '1.2',
    lesson: 'aws-ai-services',
    prompt: {
      es: 'Un fabricante de celulares de Singapur recibe por teléfono los reclamos de garantía, y un programa pone por escrito cada llamada. Otro programa compara el reclamo con miles de anteriores y marca lo que se sale de lo normal, como un mismo celular reclamado en tres ciudades, para que una persona lo revise. ¿Qué dos aplicaciones de la IA usa el fabricante? Elija dos.',
      en: 'A cell phone maker in Singapore takes warranty claims by phone, and a program turns each call into text. Another program compares the claim with thousands of earlier ones and flags anything out of the ordinary, such as the same phone claimed in three cities, so that a person can review it. Which two AI applications does the company use? Choose two.',
    },
    options: [
      {
        id: 'speech-recognition',
        correct: true,
        text: { es: 'Reconocimiento de voz', en: 'Speech recognition' },
        why: {
          es: 'Entra la voz del cliente y sale el texto de la llamada. Es el trabajo de un servicio como Amazon Transcribe.[^what-is-transcribe]',
          en: 'The customer’s voice goes in and the text of the call comes out. It is the job of a service like Amazon Transcribe.[^what-is-transcribe]',
        },
      },
      {
        id: 'fraud-detection',
        correct: true,
        text: { es: 'Detección de fraude', en: 'Fraud detection' },
        why: {
          es: 'Busca reclamos raros en datos con un formato ya definido, y AWS la da como ejemplo de trabajo para un modelo tradicional.[^responsible-ai-type-of-ai] Un mismo celular en tres ciudades puede ser un engaño o un error al anotar, y por eso lo mira una persona.',
          en: 'It looks for odd claims in data whose format is already set, and AWS gives it as an example of work for a traditional model.[^responsible-ai-type-of-ai] The same phone in three cities may be a trick or a typing mistake, so a person looks at it.',
        },
      },
      {
        id: 'speech-synthesis',
        correct: false,
        text: { es: 'Síntesis de voz', en: 'Speech synthesis' },
        why: {
          es: 'Va en sentido contrario: convierte un texto en voz, como hace Amazon Polly.[^what-is-polly] Haría falta si el programa le contestara hablando al cliente.',
          en: 'It goes the other way: it turns text into speech, as Amazon Polly does.[^what-is-polly] It would be needed if the program answered the customer out loud.',
        },
      },
      {
        id: 'forecasting',
        correct: false,
        text: { es: 'Pronóstico', en: 'Forecasting' },
        why: {
          es: 'Un pronóstico también parte de registros anteriores, pero estima una cantidad futura, como cuántos reclamos llegarán en enero. Aquí sale una lista de reclamos para revisar.',
          en: 'A forecast also starts from earlier records, but it estimates a future quantity, such as how many claims will arrive in January. What comes out here is a list of claims to review.',
        },
      },
      {
        id: 'recommendation',
        correct: false,
        text: { es: 'Sistema de recomendación', en: 'Recommendation system' },
        why: {
          es: 'Le sugeriría algo a cada cliente, como una funda para su celular, según lo que compraron otras personas. Este programa compara reclamos y no le ofrece nada a nadie.',
          en: 'It would suggest something to each customer, such as a case for their phone, from what other people bought. This program compares claims and offers nothing to anyone.',
        },
      },
    ],
  },
  {
    id: 'exam-cleaning-crew-instructions',
    type: 'single',
    task: '1.2',
    lesson: 'aws-ai-services',
    prompt: {
      es: 'Una empresa de limpieza de Montreal quiere que su personal escuche, mientras trabaja, las instrucciones impresas que le entrega cada edificio. Las instrucciones están en francés, y la empresa ya las escaneó. Muchas tienen varias páginas y tablas con cifras. La voz también debe hablar en francés. ¿Qué par de servicios conviene usar?',
      en: 'A cleaning company in Montreal wants its crews to listen, while they work, to the printed instructions each building gives them. The instructions are in French, and the company has already scanned them. Many have several pages and tables of figures. The voice has to speak French too. Which pair of services should it use?',
    },
    options: [
      {
        id: 'textract-polly',
        correct: true,
        text: {
          es: 'Amazon Textract y Amazon Polly',
          en: 'Amazon Textract and Amazon Polly',
        },
        why: {
          es: 'Textract extrae el texto de las páginas escaneadas, con sus tablas,[^what-is-textract] y Polly lo convierte en voz.[^what-is-polly] Una tabla leída de corrido puede ser difícil de seguir, así que conviene escuchar una antes de repartirla.',
          en: 'Textract extracts the text of the scanned pages, tables included,[^what-is-textract] and Polly turns it into speech.[^what-is-polly] A table read straight through can be hard to follow, so it is worth listening to one before handing it out.',
        },
      },
      {
        id: 'rekognition-polly',
        correct: false,
        text: {
          es: 'Amazon Rekognition y Amazon Polly',
          en: 'Amazon Rekognition and Amazon Polly',
        },
        why: {
          es: 'Polly sí hace falta. Rekognition dice qué aparece en una foto y también detecta palabras en ella,[^what-is-rekognition] pero un documento de varias páginas, con tablas, es trabajo de Textract.',
          en: 'Polly is needed here. Rekognition says what appears in a photo and also detects words in it,[^what-is-rekognition] but a document with several pages and tables is work for Textract.',
        },
      },
      {
        id: 'textract-transcribe',
        correct: false,
        text: {
          es: 'Amazon Textract y Amazon Transcribe',
          en: 'Amazon Textract and Amazon Transcribe',
        },
        why: {
          es: 'Textract sí hace falta, para sacar el texto de las páginas. Pero Transcribe recibe voz y entrega texto,[^what-is-transcribe] y aquí se necesita lo contrario.',
          en: 'Textract is needed to get the text out of the pages. But Transcribe takes speech and returns text,[^what-is-transcribe] and here the opposite is needed.',
        },
      },
      {
        id: 'rekognition-transcribe',
        correct: false,
        text: {
          es: 'Amazon Rekognition y Amazon Transcribe',
          en: 'Amazon Rekognition and Amazon Transcribe',
        },
        why: {
          es: 'Rekognition detecta palabras en una foto,[^what-is-rekognition] pero estos son documentos de varias páginas, con tablas. Transcribe recibe voz y entrega texto,[^what-is-transcribe] así que el personal seguiría sin oír nada.',
          en: 'Rekognition detects words in a photo,[^what-is-rekognition] but these are documents with several pages and tables. Transcribe takes speech and returns text,[^what-is-transcribe] so the crews still wouldn’t hear anything.',
        },
      },
    ],
  },
  {
    id: 'exam-cookie-line-camera',
    type: 'single',
    task: '1.2',
    lesson: 'when-to-use-ai',
    prompt: {
      es: 'En una fábrica de galletas de Monterrey, México, una cámara toma una foto de cada galleta. Junto a la línea, una computadora pequeña tiene 50 milisegundos para decir si la galleta está rota. La fábrica tiene 60,000 fotos con la etiqueta «entera» o «rota». ¿Qué conviene probar primero?',
      en: 'In a cookie factory in Monterrey, Mexico, a camera takes a photo of each cookie. A small computer beside the line has 50 milliseconds to say whether the cookie is broken. The factory has 60,000 photos labeled “whole” or “broken”. What should it try first?',
    },
    options: [
      {
        id: 'traditional',
        correct: true,
        text: {
          es: 'Un modelo tradicional, entrenado con esas fotos',
          en: 'A traditional model, trained on those photos',
        },
        why: {
          es: 'Hay una sola tarea y miles de ejemplos con la respuesta. Un modelo tradicional también puede aprender de imágenes etiquetadas,[^strategy-data-considerations-gen-ai-differences] y uno pequeño puede funcionar en esa computadora y contestar a tiempo.',
          en: 'There is a single task and thousands of examples with the answer. A traditional model can also learn from labeled images,[^strategy-data-considerations-gen-ai-differences] and a small one can run on that computer and answer in time.',
        },
      },
      {
        id: 'fm-through-api',
        correct: false,
        text: {
          es: 'Un modelo fundacional, usado por medio de su API',
          en: 'A foundation model, used through its API',
        },
        why: {
          es: 'Podría describir la foto, pero cada una tendría que salir por internet y esperar la respuesta de vuelta. Con 50 milisegundos por galleta, esa restricción operativa pesa más que todo lo que el modelo sabe hacer.',
          en: 'It could describe the photo, but each one would have to go out over the internet and wait for the answer to come back. With 50 milliseconds per cookie, that operational constraint outweighs everything else the model can do.',
        },
      },
      {
        id: 'fm-on-site',
        correct: false,
        text: {
          es: 'Un modelo fundacional, instalado en esa computadora',
          en: 'A foundation model, installed on that computer',
        },
        why: {
          es: 'Un modelo fundacional suele pedir una máquina mucho más potente que la de la línea. Para un trabajo tan concreto, uno pequeño y especializado puede rendir más por lo que cuesta.[^ml-lens-roi]',
          en: 'A foundation model usually needs a much more powerful machine than the one on the line. For a job this specific, a small specialized model can give more for what it costs.[^ml-lens-roi]',
        },
      },
      {
        id: 'cluster-photos',
        correct: false,
        text: {
          es: 'Un modelo de agrupación en clústeres, entrenado con esas fotos',
          en: 'A clustering model, trained on those photos',
        },
        why: {
          es: 'Juntaría galletas parecidas, quizá por su color, sin saber cuáles están rotas. Las etiquetas son la respuesta que el modelo tiene que aprender, y esta técnica no las usa.',
          en: 'It would put similar cookies together, perhaps by color, without knowing which are broken. The labels are the answer the model has to learn, and this technique doesn’t use them.',
        },
      },
    ],
  },
  {
    id: 'exam-ice-factory-next-stage',
    type: 'single',
    task: '1.3',
    lesson: 'ml-lifecycle',
    prompt: {
      es: 'Una fábrica de hielo de Honduras quiere un modelo propio que pronostique cuántas bolsas venderá cada día. Ya limpió los datos de seis años de ventas, eligió las características y apartó una parte de los datos para la prueba final. ¿Qué etapa sigue, y con qué servicio?',
      en: 'An ice factory in Honduras wants a model of its own to forecast how many bags it will sell each day. It has already cleaned six years of sales data, chosen the features and set aside part of the data for the final test. Which stage comes next, and with which service?',
    },
    options: [
      {
        id: 'train-sagemaker',
        correct: true,
        text: {
          es: 'Entrenar el modelo, con Amazon SageMaker AI',
          en: 'Training the model, with Amazon SageMaker AI',
        },
        why: {
          es: 'Los datos están listos, y falta que un algoritmo busque el patrón en ellos. SageMaker AI es el servicio para crear, entrenar y poner en uso modelos propios.[^what-is-sagemaker-ai]',
          en: 'The data is ready, and an algorithm still has to look for the pattern in it. SageMaker AI is the service for building, training and deploying models of your own.[^what-is-sagemaker-ai]',
        },
      },
      {
        id: 'train-bedrock',
        correct: false,
        text: {
          es: 'Entrenar el modelo, con Amazon Bedrock',
          en: 'Training the model, with Amazon Bedrock',
        },
        why: {
          es: 'La etapa es la correcta y el servicio no. Bedrock da acceso a modelos fundacionales de varias empresas,[^what-is-bedrock] que ya vienen entrenados, y este modelo tiene que salir de las ventas de la fábrica.',
          en: 'The stage is right and the service isn’t. Bedrock gives access to foundation models from several companies,[^what-is-bedrock] which come already trained, and this model has to come out of the factory’s own sales.',
        },
      },
      {
        id: 'monitor-cloudwatch',
        correct: false,
        text: {
          es: 'Supervisar el modelo, con Amazon CloudWatch',
          en: 'Monitoring the model, with Amazon CloudWatch',
        },
        why: {
          es: 'CloudWatch avisa cuando una medida llega a cierto límite.[^sagemaker-cloudwatch-metrics] Servirá cuando el modelo esté en uso, y por ahora no hay ningún modelo que mirar.',
          en: 'CloudWatch sends an alert when a measurement reaches a certain limit.[^sagemaker-cloudwatch-metrics] It will help once the model is in use, and for now there is no model to watch.',
        },
      },
      {
        id: 'prepare-databrew',
        correct: false,
        text: {
          es: 'Preparar los datos, con AWS Glue DataBrew',
          en: 'Preparing the data, with AWS Glue DataBrew',
        },
        why: {
          es: 'DataBrew limpia tablas sin que nadie escriba código.[^what-is-databrew] La fábrica ya pasó por esa etapa: los datos están limpios y las características, elegidas.',
          en: 'DataBrew cleans tables without anyone writing code.[^what-is-databrew] The factory has already been through that stage: the data is clean and the features are chosen.',
        },
      },
    ],
  },
  {
    id: 'exam-court-case-files',
    type: 'single',
    task: '1.3',
    lesson: 'running-a-model',
    prompt: {
      es: 'Un tribunal de Corea del Sur quiere que un modelo resuma sus expedientes. Las normas no permiten que salgan de los servidores del tribunal, y hay un equipo de ingenieros que mantiene esas máquinas. En una prueba, un modelo de código abierto ya entrenado los resumió bien. ¿Qué conviene hacer?',
      en: 'A court in South Korea wants a model to summarize its case files. The rules don’t allow them to leave the court’s own servers, which a team of engineers looks after. In a test, a pre-trained open source model summarized them well. What should the court do?',
    },
    options: [
      {
        id: 'host-open-model',
        correct: true,
        text: {
          es: 'Descargar el modelo y alojarlo en las máquinas del tribunal',
          en: 'Download the model and host it on the court’s machines',
        },
        why: {
          es: 'El modelo ya hace la tarea y, si está alojado ahí, los expedientes no salen del tribunal. A cambio, los ingenieros tienen que mantenerlo en marcha. Antes de usarlo, alguien debe leer su licencia.[^jumpstart-model-sources]',
          en: 'The model already does the task, and if it is hosted there, the files never leave the court. In return, the engineers have to keep it running. Before using it, someone has to read its license.[^jumpstart-model-sources]',
        },
      },
      {
        id: 'open-model-managed',
        correct: false,
        text: {
          es: 'Usar el modelo por medio de un servicio de API administrado, con los expedientes cifrados',
          en: 'Use the model through a managed API service, with the case files encrypted',
        },
        why: {
          es: 'El modelo sirve, pero el proveedor lo tiene funcionando en sus propias máquinas. El tribunal tendría que enviarle cada expediente, y las normas no lo permiten. El cifrado lo protegería en el camino, pero el expediente saldría igual.',
          en: 'The model is fine, but the provider runs it on its own machines. The court would have to send it every case file, and the rules don’t allow that. Encryption would protect a file on the way, but the file would still leave.',
        },
      },
      {
        id: 'train-own-model',
        correct: false,
        text: {
          es: 'Entrenar un modelo propio con los expedientes, en las máquinas del tribunal',
          en: 'Train a model of its own on the case files, using the court’s machines',
        },
        why: {
          es: 'Podría hacerse sin que los expedientes salieran de allí, pero crear un modelo fundacional desde cero cuesta millones de dólares, y el entrenamiento puede durar meses.[^what-are-foundation-models] Para alojar un modelo no hace falta haberlo entrenado.',
          en: 'It could be done without the files leaving the court, but building a foundation model from scratch costs millions of dollars, and training may take months.[^what-are-foundation-models] You can host a model without having trained it.',
        },
      },
      {
        id: 'proprietary-managed',
        correct: false,
        text: {
          es: 'Cambiar a un modelo propietario y usarlo por medio de su API',
          en: 'Switch to a proprietary model and use it through its API',
        },
        why: {
          es: 'Los expedientes también saldrían del tribunal. De dónde viene un modelo y dónde corre son dos decisiones distintas, y aquí las normas ya deciden la segunda.',
          en: 'The case files would leave the court this way too. Where a model comes from and where it runs are two separate decisions, and here the rules already settle the second one.',
        },
      },
    ],
  },
  {
    id: 'exam-tulip-opening-dates',
    type: 'single',
    task: '1.3',
    lesson: 'ml-lifecycle',
    prompt: {
      es: 'Un cultivador de tulipanes usa un modelo que calcula qué día se abrirá cada flor. Antes de usarlo, lo probó con datos apartados y acertaba. Este año plantó variedades nuevas. El error creció poco a poco, y él se enteró cuando un cliente le devolvió un pedido. ¿Qué práctica de MLOps le habría mostrado antes el problema?',
      en: 'A tulip grower uses a model that predicts which day each flower will open. Before using it, he tested it on data he had set aside, and it did well. This year he planted new varieties. The error grew little by little, and he found out when a customer returned an order. Which MLOps practice would have shown him the problem earlier?',
    },
    options: [
      {
        id: 'compare-weekly',
        correct: true,
        text: {
          es: 'Medir cada semana el error con las flores ya abiertas',
          en: 'Measuring the error every week on flowers that have opened',
        },
        why: {
          es: 'Eso es supervisar el modelo, y una alerta puede avisar en cuanto el error crece.[^ml-lens-monitoring] Las flores de este año ya no se parecen a las que el modelo aprendió, así que después hay que entrenarlo con datos de las variedades nuevas.',
          en: 'That is monitoring the model, and an alert can go out as soon as the error grows.[^ml-lens-monitoring] This year’s flowers are no longer like the ones the model learned from, so the next step is to train it on data from the new varieties.',
        },
      },
      {
        id: 'evaluate-more',
        correct: false,
        text: {
          es: 'Evaluar el modelo con los datos de más flores antes de usarlo',
          en: 'Evaluating the model on data from more flowers before using it',
        },
        why: {
          es: 'Esa evaluación usa datos históricos que el modelo no vio,[^ml-lens-model-evaluation] y en ellos todavía no había variedades nuevas. El problema llegó después, con el modelo ya en uso.',
          en: 'That evaluation uses historical data the model hasn’t seen,[^ml-lens-model-evaluation] and there were no new varieties in it yet. The problem came later, with the model already in use.',
        },
      },
      {
        id: 'record-experiments',
        correct: false,
        text: {
          es: 'Anotar con qué flores se entrenó cada versión del modelo',
          en: 'Noting which flowers each version of the model was trained on',
        },
        why: {
          es: 'Con ese registro se puede repetir un entrenamiento y saber cómo se llegó a un modelo.[^why-mlops] No dice cómo le va al modelo con las flores de esta semana.',
          en: 'With that record you can repeat a training run and know how a model was reached.[^why-mlops] It doesn’t say how the model is doing with this week’s flowers.',
        },
      },
      {
        id: 'keep-old-version',
        correct: false,
        text: {
          es: 'Guardar la versión anterior del modelo para volver a ella',
          en: 'Keeping the earlier version of the model to go back to',
        },
        why: {
          es: 'Poder volver atrás ayuda cuando falla una versión recién puesta en uso.[^what-is-mlops] Aquí el modelo es el mismo de siempre, y una versión más vieja tampoco conocería las variedades nuevas.',
          en: 'Being able to roll back helps when a version that has just gone into use fails.[^what-is-mlops] Here the model is the same as ever, and an older version wouldn’t know the new varieties either.',
        },
      },
    ],
  },
  {
    id: 'exam-port-container-insects',
    type: 'multiple',
    task: '1.3',
    lesson: 'model-metrics',
    prompt: {
      es: 'En un puerto de Fiyi, un modelo marca los contenedores que pueden traer insectos, y los inspectores abren esos y, al azar, algunos de los demás. La directora quiere saber qué parte de los contenedores con insectos encontró el modelo, y si este ahorra más de lo que cuesta. ¿Qué dos medidas se lo dicen? Elija dos.',
      en: 'At a port in Fiji, a model flags the containers that may be carrying insects, and the inspectors open those and, at random, some of the others. The director wants to know what share of the containers with insects the model found, and whether the model saves more than it costs. Which two measures tell her? Choose two.',
    },
    options: [
      {
        id: 'recall',
        correct: true,
        text: { es: 'Exhaustividad (recall)', en: 'Recall' },
        why: {
          es: 'Divide los contenedores con insectos que el modelo marcó entre todos los que los traían.[^sagemaker-canvas-metrics] Los que se abren al azar sirven para estimar cuántos se le escaparon.',
          en: 'It divides the containers with insects that the model flagged by all the containers that had them.[^sagemaker-canvas-metrics] The ones opened at random help estimate how many it missed.',
        },
      },
      {
        id: 'roi',
        correct: true,
        text: {
          es: 'Retorno de la inversión (ROI)',
          en: 'Return on investment (ROI)',
        },
        why: {
          es: 'Es lo que se gana menos lo que se gasta, dividido entre lo que se gasta. Si sale negativo, el modelo cuesta más de lo que ahorra. AWS aconseja analizarlo antes de poner recursos en un proyecto de ML.[^ml-lens-roi]',
          en: 'It is what you gain minus what you spend, divided by what you spend. If it comes out negative, the model costs more than it saves. AWS advises analyzing it before putting resources into an ML project.[^ml-lens-roi]',
        },
      },
      {
        id: 'precision',
        correct: false,
        text: { es: 'Precisión (precision)', en: 'Precision' },
        why: {
          es: 'Contesta otra pregunta: de los contenedores marcados, cuántos traían insectos de verdad.[^sagemaker-canvas-metrics] Les sirve a los inspectores, que pierden tiempo con cada falsa alarma.',
          en: 'It answers another question: of the containers flagged, how many really had insects.[^sagemaker-canvas-metrics] It is useful to the inspectors, who lose time on every false alarm.',
        },
      },
      {
        id: 'accuracy',
        correct: false,
        text: { es: 'Exactitud (accuracy)', en: 'Accuracy' },
        why: {
          es: 'Cuenta juntas todas las respuestas correctas, también las de los contenedores limpios. Si muy pocos traen insectos, puede ser muy alta aunque el modelo no encuentre ninguno.[^google-accuracy-precision-recall]',
          en: 'It counts all the right answers together, including those for clean containers. If very few carry insects, it can be very high even when the model finds none of them.[^google-accuracy-precision-recall]',
        },
      },
      {
        id: 'cost-per-user',
        correct: false,
        text: { es: 'Costo por usuario', en: 'Cost per user' },
        why: {
          es: 'Divide el gasto total entre las personas que usan el modelo. Dice lo que cuesta, y la directora también necesita saber lo que ahorra.',
          en: 'It divides the total spending by the people who use the model. It says what the model costs, and the director also needs to know what it saves.',
        },
      },
    ],
  },
]
